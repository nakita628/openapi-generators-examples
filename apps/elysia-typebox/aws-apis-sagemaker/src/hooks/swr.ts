import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetSageMakerAddAssociationKey() {
  return ['#X-Amz-Target=SageMaker.AddAssociation'] as const
}

export function getXAmzTargetSageMakerAddTagsKey() {
  return ['#X-Amz-Target=SageMaker.AddTags'] as const
}

export function getXAmzTargetSageMakerAssociateTrialComponentKey() {
  return ['#X-Amz-Target=SageMaker.AssociateTrialComponent'] as const
}

export function getXAmzTargetSageMakerBatchDescribeModelPackageKey() {
  return ['#X-Amz-Target=SageMaker.BatchDescribeModelPackage'] as const
}

export function getXAmzTargetSageMakerCreateActionKey() {
  return ['#X-Amz-Target=SageMaker.CreateAction'] as const
}

export function getXAmzTargetSageMakerCreateAlgorithmKey() {
  return ['#X-Amz-Target=SageMaker.CreateAlgorithm'] as const
}

export function getXAmzTargetSageMakerCreateAppKey() {
  return ['#X-Amz-Target=SageMaker.CreateApp'] as const
}

export function getXAmzTargetSageMakerCreateAppImageConfigKey() {
  return ['#X-Amz-Target=SageMaker.CreateAppImageConfig'] as const
}

export function getXAmzTargetSageMakerCreateArtifactKey() {
  return ['#X-Amz-Target=SageMaker.CreateArtifact'] as const
}

export function getXAmzTargetSageMakerCreateAutoMLJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateAutoMLJob'] as const
}

export function getXAmzTargetSageMakerCreateAutoMLJobV2Key() {
  return ['#X-Amz-Target=SageMaker.CreateAutoMLJobV2'] as const
}

export function getXAmzTargetSageMakerCreateCodeRepositoryKey() {
  return ['#X-Amz-Target=SageMaker.CreateCodeRepository'] as const
}

export function getXAmzTargetSageMakerCreateCompilationJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateCompilationJob'] as const
}

export function getXAmzTargetSageMakerCreateContextKey() {
  return ['#X-Amz-Target=SageMaker.CreateContext'] as const
}

export function getXAmzTargetSageMakerCreateDataQualityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition'] as const
}

export function getXAmzTargetSageMakerCreateDeviceFleetKey() {
  return ['#X-Amz-Target=SageMaker.CreateDeviceFleet'] as const
}

export function getXAmzTargetSageMakerCreateDomainKey() {
  return ['#X-Amz-Target=SageMaker.CreateDomain'] as const
}

export function getXAmzTargetSageMakerCreateEdgeDeploymentPlanKey() {
  return ['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan'] as const
}

export function getXAmzTargetSageMakerCreateEdgeDeploymentStageKey() {
  return ['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage'] as const
}

export function getXAmzTargetSageMakerCreateEdgePackagingJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateEdgePackagingJob'] as const
}

export function getXAmzTargetSageMakerCreateEndpointKey() {
  return ['#X-Amz-Target=SageMaker.CreateEndpoint'] as const
}

export function getXAmzTargetSageMakerCreateEndpointConfigKey() {
  return ['#X-Amz-Target=SageMaker.CreateEndpointConfig'] as const
}

export function getXAmzTargetSageMakerCreateExperimentKey() {
  return ['#X-Amz-Target=SageMaker.CreateExperiment'] as const
}

export function getXAmzTargetSageMakerCreateFeatureGroupKey() {
  return ['#X-Amz-Target=SageMaker.CreateFeatureGroup'] as const
}

export function getXAmzTargetSageMakerCreateFlowDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.CreateFlowDefinition'] as const
}

export function getXAmzTargetSageMakerCreateHubKey() {
  return ['#X-Amz-Target=SageMaker.CreateHub'] as const
}

export function getXAmzTargetSageMakerCreateHumanTaskUiKey() {
  return ['#X-Amz-Target=SageMaker.CreateHumanTaskUi'] as const
}

export function getXAmzTargetSageMakerCreateHyperParameterTuningJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob'] as const
}

export function getXAmzTargetSageMakerCreateImageKey() {
  return ['#X-Amz-Target=SageMaker.CreateImage'] as const
}

export function getXAmzTargetSageMakerCreateImageVersionKey() {
  return ['#X-Amz-Target=SageMaker.CreateImageVersion'] as const
}

export function getXAmzTargetSageMakerCreateInferenceExperimentKey() {
  return ['#X-Amz-Target=SageMaker.CreateInferenceExperiment'] as const
}

export function getXAmzTargetSageMakerCreateInferenceRecommendationsJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob'] as const
}

export function getXAmzTargetSageMakerCreateLabelingJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateLabelingJob'] as const
}

export function getXAmzTargetSageMakerCreateModelKey() {
  return ['#X-Amz-Target=SageMaker.CreateModel'] as const
}

export function getXAmzTargetSageMakerCreateModelBiasJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition'] as const
}

export function getXAmzTargetSageMakerCreateModelCardKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelCard'] as const
}

export function getXAmzTargetSageMakerCreateModelCardExportJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelCardExportJob'] as const
}

export function getXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition'] as const
}

export function getXAmzTargetSageMakerCreateModelPackageKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelPackage'] as const
}

export function getXAmzTargetSageMakerCreateModelPackageGroupKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelPackageGroup'] as const
}

export function getXAmzTargetSageMakerCreateModelQualityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition'] as const
}

export function getXAmzTargetSageMakerCreateMonitoringScheduleKey() {
  return ['#X-Amz-Target=SageMaker.CreateMonitoringSchedule'] as const
}

export function getXAmzTargetSageMakerCreateNotebookInstanceKey() {
  return ['#X-Amz-Target=SageMaker.CreateNotebookInstance'] as const
}

export function getXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerCreatePipelineKey() {
  return ['#X-Amz-Target=SageMaker.CreatePipeline'] as const
}

export function getXAmzTargetSageMakerCreatePresignedDomainUrlKey() {
  return ['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl'] as const
}

export function getXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlKey() {
  return ['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl'] as const
}

export function getXAmzTargetSageMakerCreateProcessingJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateProcessingJob'] as const
}

export function getXAmzTargetSageMakerCreateProjectKey() {
  return ['#X-Amz-Target=SageMaker.CreateProject'] as const
}

export function getXAmzTargetSageMakerCreateSpaceKey() {
  return ['#X-Amz-Target=SageMaker.CreateSpace'] as const
}

export function getXAmzTargetSageMakerCreateStudioLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerCreateTrainingJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateTrainingJob'] as const
}

export function getXAmzTargetSageMakerCreateTransformJobKey() {
  return ['#X-Amz-Target=SageMaker.CreateTransformJob'] as const
}

export function getXAmzTargetSageMakerCreateTrialKey() {
  return ['#X-Amz-Target=SageMaker.CreateTrial'] as const
}

export function getXAmzTargetSageMakerCreateTrialComponentKey() {
  return ['#X-Amz-Target=SageMaker.CreateTrialComponent'] as const
}

export function getXAmzTargetSageMakerCreateUserProfileKey() {
  return ['#X-Amz-Target=SageMaker.CreateUserProfile'] as const
}

export function getXAmzTargetSageMakerCreateWorkforceKey() {
  return ['#X-Amz-Target=SageMaker.CreateWorkforce'] as const
}

export function getXAmzTargetSageMakerCreateWorkteamKey() {
  return ['#X-Amz-Target=SageMaker.CreateWorkteam'] as const
}

export function getXAmzTargetSageMakerDeleteActionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteAction'] as const
}

export function getXAmzTargetSageMakerDeleteAlgorithmKey() {
  return ['#X-Amz-Target=SageMaker.DeleteAlgorithm'] as const
}

export function getXAmzTargetSageMakerDeleteAppKey() {
  return ['#X-Amz-Target=SageMaker.DeleteApp'] as const
}

export function getXAmzTargetSageMakerDeleteAppImageConfigKey() {
  return ['#X-Amz-Target=SageMaker.DeleteAppImageConfig'] as const
}

export function getXAmzTargetSageMakerDeleteArtifactKey() {
  return ['#X-Amz-Target=SageMaker.DeleteArtifact'] as const
}

export function getXAmzTargetSageMakerDeleteAssociationKey() {
  return ['#X-Amz-Target=SageMaker.DeleteAssociation'] as const
}

export function getXAmzTargetSageMakerDeleteCodeRepositoryKey() {
  return ['#X-Amz-Target=SageMaker.DeleteCodeRepository'] as const
}

export function getXAmzTargetSageMakerDeleteContextKey() {
  return ['#X-Amz-Target=SageMaker.DeleteContext'] as const
}

export function getXAmzTargetSageMakerDeleteDataQualityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition'] as const
}

export function getXAmzTargetSageMakerDeleteDeviceFleetKey() {
  return ['#X-Amz-Target=SageMaker.DeleteDeviceFleet'] as const
}

export function getXAmzTargetSageMakerDeleteDomainKey() {
  return ['#X-Amz-Target=SageMaker.DeleteDomain'] as const
}

export function getXAmzTargetSageMakerDeleteEdgeDeploymentPlanKey() {
  return ['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan'] as const
}

export function getXAmzTargetSageMakerDeleteEdgeDeploymentStageKey() {
  return ['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage'] as const
}

export function getXAmzTargetSageMakerDeleteEndpointKey() {
  return ['#X-Amz-Target=SageMaker.DeleteEndpoint'] as const
}

export function getXAmzTargetSageMakerDeleteEndpointConfigKey() {
  return ['#X-Amz-Target=SageMaker.DeleteEndpointConfig'] as const
}

export function getXAmzTargetSageMakerDeleteExperimentKey() {
  return ['#X-Amz-Target=SageMaker.DeleteExperiment'] as const
}

export function getXAmzTargetSageMakerDeleteFeatureGroupKey() {
  return ['#X-Amz-Target=SageMaker.DeleteFeatureGroup'] as const
}

export function getXAmzTargetSageMakerDeleteFlowDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteFlowDefinition'] as const
}

export function getXAmzTargetSageMakerDeleteHubKey() {
  return ['#X-Amz-Target=SageMaker.DeleteHub'] as const
}

export function getXAmzTargetSageMakerDeleteHubContentKey() {
  return ['#X-Amz-Target=SageMaker.DeleteHubContent'] as const
}

export function getXAmzTargetSageMakerDeleteHumanTaskUiKey() {
  return ['#X-Amz-Target=SageMaker.DeleteHumanTaskUi'] as const
}

export function getXAmzTargetSageMakerDeleteImageKey() {
  return ['#X-Amz-Target=SageMaker.DeleteImage'] as const
}

export function getXAmzTargetSageMakerDeleteImageVersionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteImageVersion'] as const
}

export function getXAmzTargetSageMakerDeleteInferenceExperimentKey() {
  return ['#X-Amz-Target=SageMaker.DeleteInferenceExperiment'] as const
}

export function getXAmzTargetSageMakerDeleteModelKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModel'] as const
}

export function getXAmzTargetSageMakerDeleteModelBiasJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition'] as const
}

export function getXAmzTargetSageMakerDeleteModelCardKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelCard'] as const
}

export function getXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition'] as const
}

export function getXAmzTargetSageMakerDeleteModelPackageKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelPackage'] as const
}

export function getXAmzTargetSageMakerDeleteModelPackageGroupKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelPackageGroup'] as const
}

export function getXAmzTargetSageMakerDeleteModelPackageGroupPolicyKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy'] as const
}

export function getXAmzTargetSageMakerDeleteModelQualityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition'] as const
}

export function getXAmzTargetSageMakerDeleteMonitoringScheduleKey() {
  return ['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule'] as const
}

export function getXAmzTargetSageMakerDeleteNotebookInstanceKey() {
  return ['#X-Amz-Target=SageMaker.DeleteNotebookInstance'] as const
}

export function getXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerDeletePipelineKey() {
  return ['#X-Amz-Target=SageMaker.DeletePipeline'] as const
}

export function getXAmzTargetSageMakerDeleteProjectKey() {
  return ['#X-Amz-Target=SageMaker.DeleteProject'] as const
}

export function getXAmzTargetSageMakerDeleteSpaceKey() {
  return ['#X-Amz-Target=SageMaker.DeleteSpace'] as const
}

export function getXAmzTargetSageMakerDeleteStudioLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerDeleteTagsKey() {
  return ['#X-Amz-Target=SageMaker.DeleteTags'] as const
}

export function getXAmzTargetSageMakerDeleteTrialKey() {
  return ['#X-Amz-Target=SageMaker.DeleteTrial'] as const
}

export function getXAmzTargetSageMakerDeleteTrialComponentKey() {
  return ['#X-Amz-Target=SageMaker.DeleteTrialComponent'] as const
}

export function getXAmzTargetSageMakerDeleteUserProfileKey() {
  return ['#X-Amz-Target=SageMaker.DeleteUserProfile'] as const
}

export function getXAmzTargetSageMakerDeleteWorkforceKey() {
  return ['#X-Amz-Target=SageMaker.DeleteWorkforce'] as const
}

export function getXAmzTargetSageMakerDeleteWorkteamKey() {
  return ['#X-Amz-Target=SageMaker.DeleteWorkteam'] as const
}

export function getXAmzTargetSageMakerDeregisterDevicesKey() {
  return ['#X-Amz-Target=SageMaker.DeregisterDevices'] as const
}

export function getXAmzTargetSageMakerDescribeActionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeAction'] as const
}

export function getXAmzTargetSageMakerDescribeAlgorithmKey() {
  return ['#X-Amz-Target=SageMaker.DescribeAlgorithm'] as const
}

export function getXAmzTargetSageMakerDescribeAppKey() {
  return ['#X-Amz-Target=SageMaker.DescribeApp'] as const
}

export function getXAmzTargetSageMakerDescribeAppImageConfigKey() {
  return ['#X-Amz-Target=SageMaker.DescribeAppImageConfig'] as const
}

export function getXAmzTargetSageMakerDescribeArtifactKey() {
  return ['#X-Amz-Target=SageMaker.DescribeArtifact'] as const
}

export function getXAmzTargetSageMakerDescribeAutoMLJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeAutoMLJob'] as const
}

export function getXAmzTargetSageMakerDescribeAutoMLJobV2Key() {
  return ['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2'] as const
}

export function getXAmzTargetSageMakerDescribeCodeRepositoryKey() {
  return ['#X-Amz-Target=SageMaker.DescribeCodeRepository'] as const
}

export function getXAmzTargetSageMakerDescribeCompilationJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeCompilationJob'] as const
}

export function getXAmzTargetSageMakerDescribeContextKey() {
  return ['#X-Amz-Target=SageMaker.DescribeContext'] as const
}

export function getXAmzTargetSageMakerDescribeDataQualityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition'] as const
}

export function getXAmzTargetSageMakerDescribeDeviceKey() {
  return ['#X-Amz-Target=SageMaker.DescribeDevice'] as const
}

export function getXAmzTargetSageMakerDescribeDeviceFleetKey() {
  return ['#X-Amz-Target=SageMaker.DescribeDeviceFleet'] as const
}

export function getXAmzTargetSageMakerDescribeDomainKey() {
  return ['#X-Amz-Target=SageMaker.DescribeDomain'] as const
}

export function getXAmzTargetSageMakerDescribeEdgeDeploymentPlanKey() {
  return ['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan'] as const
}

export function getXAmzTargetSageMakerDescribeEdgePackagingJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob'] as const
}

export function getXAmzTargetSageMakerDescribeEndpointKey() {
  return ['#X-Amz-Target=SageMaker.DescribeEndpoint'] as const
}

export function getXAmzTargetSageMakerDescribeEndpointConfigKey() {
  return ['#X-Amz-Target=SageMaker.DescribeEndpointConfig'] as const
}

export function getXAmzTargetSageMakerDescribeExperimentKey() {
  return ['#X-Amz-Target=SageMaker.DescribeExperiment'] as const
}

export function getXAmzTargetSageMakerDescribeFeatureGroupKey() {
  return ['#X-Amz-Target=SageMaker.DescribeFeatureGroup'] as const
}

export function getXAmzTargetSageMakerDescribeFeatureMetadataKey() {
  return ['#X-Amz-Target=SageMaker.DescribeFeatureMetadata'] as const
}

export function getXAmzTargetSageMakerDescribeFlowDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeFlowDefinition'] as const
}

export function getXAmzTargetSageMakerDescribeHubKey() {
  return ['#X-Amz-Target=SageMaker.DescribeHub'] as const
}

export function getXAmzTargetSageMakerDescribeHubContentKey() {
  return ['#X-Amz-Target=SageMaker.DescribeHubContent'] as const
}

export function getXAmzTargetSageMakerDescribeHumanTaskUiKey() {
  return ['#X-Amz-Target=SageMaker.DescribeHumanTaskUi'] as const
}

export function getXAmzTargetSageMakerDescribeHyperParameterTuningJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob'] as const
}

export function getXAmzTargetSageMakerDescribeImageKey() {
  return ['#X-Amz-Target=SageMaker.DescribeImage'] as const
}

export function getXAmzTargetSageMakerDescribeImageVersionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeImageVersion'] as const
}

export function getXAmzTargetSageMakerDescribeInferenceExperimentKey() {
  return ['#X-Amz-Target=SageMaker.DescribeInferenceExperiment'] as const
}

export function getXAmzTargetSageMakerDescribeInferenceRecommendationsJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob'] as const
}

export function getXAmzTargetSageMakerDescribeLabelingJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeLabelingJob'] as const
}

export function getXAmzTargetSageMakerDescribeLineageGroupKey() {
  return ['#X-Amz-Target=SageMaker.DescribeLineageGroup'] as const
}

export function getXAmzTargetSageMakerDescribeModelKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModel'] as const
}

export function getXAmzTargetSageMakerDescribeModelBiasJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition'] as const
}

export function getXAmzTargetSageMakerDescribeModelCardKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelCard'] as const
}

export function getXAmzTargetSageMakerDescribeModelCardExportJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelCardExportJob'] as const
}

export function getXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition'] as const
}

export function getXAmzTargetSageMakerDescribeModelPackageKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelPackage'] as const
}

export function getXAmzTargetSageMakerDescribeModelPackageGroupKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelPackageGroup'] as const
}

export function getXAmzTargetSageMakerDescribeModelQualityJobDefinitionKey() {
  return ['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition'] as const
}

export function getXAmzTargetSageMakerDescribeMonitoringScheduleKey() {
  return ['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule'] as const
}

export function getXAmzTargetSageMakerDescribeNotebookInstanceKey() {
  return ['#X-Amz-Target=SageMaker.DescribeNotebookInstance'] as const
}

export function getXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerDescribePipelineKey() {
  return ['#X-Amz-Target=SageMaker.DescribePipeline'] as const
}

export function getXAmzTargetSageMakerDescribePipelineDefinitionForExecutionKey() {
  return ['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution'] as const
}

export function getXAmzTargetSageMakerDescribePipelineExecutionKey() {
  return ['#X-Amz-Target=SageMaker.DescribePipelineExecution'] as const
}

export function getXAmzTargetSageMakerDescribeProcessingJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeProcessingJob'] as const
}

export function getXAmzTargetSageMakerDescribeProjectKey() {
  return ['#X-Amz-Target=SageMaker.DescribeProject'] as const
}

export function getXAmzTargetSageMakerDescribeSpaceKey() {
  return ['#X-Amz-Target=SageMaker.DescribeSpace'] as const
}

export function getXAmzTargetSageMakerDescribeStudioLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerDescribeSubscribedWorkteamKey() {
  return ['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam'] as const
}

export function getXAmzTargetSageMakerDescribeTrainingJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeTrainingJob'] as const
}

export function getXAmzTargetSageMakerDescribeTransformJobKey() {
  return ['#X-Amz-Target=SageMaker.DescribeTransformJob'] as const
}

export function getXAmzTargetSageMakerDescribeTrialKey() {
  return ['#X-Amz-Target=SageMaker.DescribeTrial'] as const
}

export function getXAmzTargetSageMakerDescribeTrialComponentKey() {
  return ['#X-Amz-Target=SageMaker.DescribeTrialComponent'] as const
}

export function getXAmzTargetSageMakerDescribeUserProfileKey() {
  return ['#X-Amz-Target=SageMaker.DescribeUserProfile'] as const
}

export function getXAmzTargetSageMakerDescribeWorkforceKey() {
  return ['#X-Amz-Target=SageMaker.DescribeWorkforce'] as const
}

export function getXAmzTargetSageMakerDescribeWorkteamKey() {
  return ['#X-Amz-Target=SageMaker.DescribeWorkteam'] as const
}

export function getXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioKey() {
  return ['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio'] as const
}

export function getXAmzTargetSageMakerDisassociateTrialComponentKey() {
  return ['#X-Amz-Target=SageMaker.DisassociateTrialComponent'] as const
}

export function getXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioKey() {
  return ['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio'] as const
}

export function getXAmzTargetSageMakerGetDeviceFleetReportKey() {
  return ['#X-Amz-Target=SageMaker.GetDeviceFleetReport'] as const
}

export function getXAmzTargetSageMakerGetLineageGroupPolicyKey() {
  return ['#X-Amz-Target=SageMaker.GetLineageGroupPolicy'] as const
}

export function getXAmzTargetSageMakerGetModelPackageGroupPolicyKey() {
  return ['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy'] as const
}

export function getXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusKey() {
  return ['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus'] as const
}

export function getXAmzTargetSageMakerGetSearchSuggestionsKey() {
  return ['#X-Amz-Target=SageMaker.GetSearchSuggestions'] as const
}

export function getXAmzTargetSageMakerImportHubContentKey() {
  return ['#X-Amz-Target=SageMaker.ImportHubContent'] as const
}

export function getXAmzTargetSageMakerListActionsKey() {
  return ['#X-Amz-Target=SageMaker.ListActions'] as const
}

export function getXAmzTargetSageMakerListAlgorithmsKey() {
  return ['#X-Amz-Target=SageMaker.ListAlgorithms'] as const
}

export function getXAmzTargetSageMakerListAliasesKey() {
  return ['#X-Amz-Target=SageMaker.ListAliases'] as const
}

export function getXAmzTargetSageMakerListAppImageConfigsKey() {
  return ['#X-Amz-Target=SageMaker.ListAppImageConfigs'] as const
}

export function getXAmzTargetSageMakerListAppsKey() {
  return ['#X-Amz-Target=SageMaker.ListApps'] as const
}

export function getXAmzTargetSageMakerListArtifactsKey() {
  return ['#X-Amz-Target=SageMaker.ListArtifacts'] as const
}

export function getXAmzTargetSageMakerListAssociationsKey() {
  return ['#X-Amz-Target=SageMaker.ListAssociations'] as const
}

export function getXAmzTargetSageMakerListAutoMLJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListAutoMLJobs'] as const
}

export function getXAmzTargetSageMakerListCandidatesForAutoMLJobKey() {
  return ['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob'] as const
}

export function getXAmzTargetSageMakerListCodeRepositoriesKey() {
  return ['#X-Amz-Target=SageMaker.ListCodeRepositories'] as const
}

export function getXAmzTargetSageMakerListCompilationJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListCompilationJobs'] as const
}

export function getXAmzTargetSageMakerListContextsKey() {
  return ['#X-Amz-Target=SageMaker.ListContexts'] as const
}

export function getXAmzTargetSageMakerListDataQualityJobDefinitionsKey() {
  return ['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions'] as const
}

export function getXAmzTargetSageMakerListDeviceFleetsKey() {
  return ['#X-Amz-Target=SageMaker.ListDeviceFleets'] as const
}

export function getXAmzTargetSageMakerListDevicesKey() {
  return ['#X-Amz-Target=SageMaker.ListDevices'] as const
}

export function getXAmzTargetSageMakerListDomainsKey() {
  return ['#X-Amz-Target=SageMaker.ListDomains'] as const
}

export function getXAmzTargetSageMakerListEdgeDeploymentPlansKey() {
  return ['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans'] as const
}

export function getXAmzTargetSageMakerListEdgePackagingJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListEdgePackagingJobs'] as const
}

export function getXAmzTargetSageMakerListEndpointConfigsKey() {
  return ['#X-Amz-Target=SageMaker.ListEndpointConfigs'] as const
}

export function getXAmzTargetSageMakerListEndpointsKey() {
  return ['#X-Amz-Target=SageMaker.ListEndpoints'] as const
}

export function getXAmzTargetSageMakerListExperimentsKey() {
  return ['#X-Amz-Target=SageMaker.ListExperiments'] as const
}

export function getXAmzTargetSageMakerListFeatureGroupsKey() {
  return ['#X-Amz-Target=SageMaker.ListFeatureGroups'] as const
}

export function getXAmzTargetSageMakerListFlowDefinitionsKey() {
  return ['#X-Amz-Target=SageMaker.ListFlowDefinitions'] as const
}

export function getXAmzTargetSageMakerListHubContentVersionsKey() {
  return ['#X-Amz-Target=SageMaker.ListHubContentVersions'] as const
}

export function getXAmzTargetSageMakerListHubContentsKey() {
  return ['#X-Amz-Target=SageMaker.ListHubContents'] as const
}

export function getXAmzTargetSageMakerListHubsKey() {
  return ['#X-Amz-Target=SageMaker.ListHubs'] as const
}

export function getXAmzTargetSageMakerListHumanTaskUisKey() {
  return ['#X-Amz-Target=SageMaker.ListHumanTaskUis'] as const
}

export function getXAmzTargetSageMakerListHyperParameterTuningJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs'] as const
}

export function getXAmzTargetSageMakerListImageVersionsKey() {
  return ['#X-Amz-Target=SageMaker.ListImageVersions'] as const
}

export function getXAmzTargetSageMakerListImagesKey() {
  return ['#X-Amz-Target=SageMaker.ListImages'] as const
}

export function getXAmzTargetSageMakerListInferenceExperimentsKey() {
  return ['#X-Amz-Target=SageMaker.ListInferenceExperiments'] as const
}

export function getXAmzTargetSageMakerListInferenceRecommendationsJobStepsKey() {
  return ['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps'] as const
}

export function getXAmzTargetSageMakerListInferenceRecommendationsJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs'] as const
}

export function getXAmzTargetSageMakerListLabelingJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListLabelingJobs'] as const
}

export function getXAmzTargetSageMakerListLabelingJobsForWorkteamKey() {
  return ['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam'] as const
}

export function getXAmzTargetSageMakerListLineageGroupsKey() {
  return ['#X-Amz-Target=SageMaker.ListLineageGroups'] as const
}

export function getXAmzTargetSageMakerListModelBiasJobDefinitionsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions'] as const
}

export function getXAmzTargetSageMakerListModelCardExportJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelCardExportJobs'] as const
}

export function getXAmzTargetSageMakerListModelCardVersionsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelCardVersions'] as const
}

export function getXAmzTargetSageMakerListModelCardsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelCards'] as const
}

export function getXAmzTargetSageMakerListModelExplainabilityJobDefinitionsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions'] as const
}

export function getXAmzTargetSageMakerListModelMetadataKey() {
  return ['#X-Amz-Target=SageMaker.ListModelMetadata'] as const
}

export function getXAmzTargetSageMakerListModelPackageGroupsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelPackageGroups'] as const
}

export function getXAmzTargetSageMakerListModelPackagesKey() {
  return ['#X-Amz-Target=SageMaker.ListModelPackages'] as const
}

export function getXAmzTargetSageMakerListModelQualityJobDefinitionsKey() {
  return ['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions'] as const
}

export function getXAmzTargetSageMakerListModelsKey() {
  return ['#X-Amz-Target=SageMaker.ListModels'] as const
}

export function getXAmzTargetSageMakerListMonitoringAlertHistoryKey() {
  return ['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory'] as const
}

export function getXAmzTargetSageMakerListMonitoringAlertsKey() {
  return ['#X-Amz-Target=SageMaker.ListMonitoringAlerts'] as const
}

export function getXAmzTargetSageMakerListMonitoringExecutionsKey() {
  return ['#X-Amz-Target=SageMaker.ListMonitoringExecutions'] as const
}

export function getXAmzTargetSageMakerListMonitoringSchedulesKey() {
  return ['#X-Amz-Target=SageMaker.ListMonitoringSchedules'] as const
}

export function getXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsKey() {
  return ['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs'] as const
}

export function getXAmzTargetSageMakerListNotebookInstancesKey() {
  return ['#X-Amz-Target=SageMaker.ListNotebookInstances'] as const
}

export function getXAmzTargetSageMakerListPipelineExecutionStepsKey() {
  return ['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps'] as const
}

export function getXAmzTargetSageMakerListPipelineExecutionsKey() {
  return ['#X-Amz-Target=SageMaker.ListPipelineExecutions'] as const
}

export function getXAmzTargetSageMakerListPipelineParametersForExecutionKey() {
  return ['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution'] as const
}

export function getXAmzTargetSageMakerListPipelinesKey() {
  return ['#X-Amz-Target=SageMaker.ListPipelines'] as const
}

export function getXAmzTargetSageMakerListProcessingJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListProcessingJobs'] as const
}

export function getXAmzTargetSageMakerListProjectsKey() {
  return ['#X-Amz-Target=SageMaker.ListProjects'] as const
}

export function getXAmzTargetSageMakerListSpacesKey() {
  return ['#X-Amz-Target=SageMaker.ListSpaces'] as const
}

export function getXAmzTargetSageMakerListStageDevicesKey() {
  return ['#X-Amz-Target=SageMaker.ListStageDevices'] as const
}

export function getXAmzTargetSageMakerListStudioLifecycleConfigsKey() {
  return ['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs'] as const
}

export function getXAmzTargetSageMakerListSubscribedWorkteamsKey() {
  return ['#X-Amz-Target=SageMaker.ListSubscribedWorkteams'] as const
}

export function getXAmzTargetSageMakerListTagsKey() {
  return ['#X-Amz-Target=SageMaker.ListTags'] as const
}

export function getXAmzTargetSageMakerListTrainingJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListTrainingJobs'] as const
}

export function getXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobKey() {
  return ['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob'] as const
}

export function getXAmzTargetSageMakerListTransformJobsKey() {
  return ['#X-Amz-Target=SageMaker.ListTransformJobs'] as const
}

export function getXAmzTargetSageMakerListTrialComponentsKey() {
  return ['#X-Amz-Target=SageMaker.ListTrialComponents'] as const
}

export function getXAmzTargetSageMakerListTrialsKey() {
  return ['#X-Amz-Target=SageMaker.ListTrials'] as const
}

export function getXAmzTargetSageMakerListUserProfilesKey() {
  return ['#X-Amz-Target=SageMaker.ListUserProfiles'] as const
}

export function getXAmzTargetSageMakerListWorkforcesKey() {
  return ['#X-Amz-Target=SageMaker.ListWorkforces'] as const
}

export function getXAmzTargetSageMakerListWorkteamsKey() {
  return ['#X-Amz-Target=SageMaker.ListWorkteams'] as const
}

export function getXAmzTargetSageMakerPutModelPackageGroupPolicyKey() {
  return ['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy'] as const
}

export function getXAmzTargetSageMakerQueryLineageKey() {
  return ['#X-Amz-Target=SageMaker.QueryLineage'] as const
}

export function getXAmzTargetSageMakerRegisterDevicesKey() {
  return ['#X-Amz-Target=SageMaker.RegisterDevices'] as const
}

export function getXAmzTargetSageMakerRenderUiTemplateKey() {
  return ['#X-Amz-Target=SageMaker.RenderUiTemplate'] as const
}

export function getXAmzTargetSageMakerRetryPipelineExecutionKey() {
  return ['#X-Amz-Target=SageMaker.RetryPipelineExecution'] as const
}

export function getXAmzTargetSageMakerSearchKey() {
  return ['#X-Amz-Target=SageMaker.Search'] as const
}

export function getXAmzTargetSageMakerSendPipelineExecutionStepFailureKey() {
  return ['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure'] as const
}

export function getXAmzTargetSageMakerSendPipelineExecutionStepSuccessKey() {
  return ['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess'] as const
}

export function getXAmzTargetSageMakerStartEdgeDeploymentStageKey() {
  return ['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage'] as const
}

export function getXAmzTargetSageMakerStartInferenceExperimentKey() {
  return ['#X-Amz-Target=SageMaker.StartInferenceExperiment'] as const
}

export function getXAmzTargetSageMakerStartMonitoringScheduleKey() {
  return ['#X-Amz-Target=SageMaker.StartMonitoringSchedule'] as const
}

export function getXAmzTargetSageMakerStartNotebookInstanceKey() {
  return ['#X-Amz-Target=SageMaker.StartNotebookInstance'] as const
}

export function getXAmzTargetSageMakerStartPipelineExecutionKey() {
  return ['#X-Amz-Target=SageMaker.StartPipelineExecution'] as const
}

export function getXAmzTargetSageMakerStopAutoMLJobKey() {
  return ['#X-Amz-Target=SageMaker.StopAutoMLJob'] as const
}

export function getXAmzTargetSageMakerStopCompilationJobKey() {
  return ['#X-Amz-Target=SageMaker.StopCompilationJob'] as const
}

export function getXAmzTargetSageMakerStopEdgeDeploymentStageKey() {
  return ['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage'] as const
}

export function getXAmzTargetSageMakerStopEdgePackagingJobKey() {
  return ['#X-Amz-Target=SageMaker.StopEdgePackagingJob'] as const
}

export function getXAmzTargetSageMakerStopHyperParameterTuningJobKey() {
  return ['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob'] as const
}

export function getXAmzTargetSageMakerStopInferenceExperimentKey() {
  return ['#X-Amz-Target=SageMaker.StopInferenceExperiment'] as const
}

export function getXAmzTargetSageMakerStopInferenceRecommendationsJobKey() {
  return ['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob'] as const
}

export function getXAmzTargetSageMakerStopLabelingJobKey() {
  return ['#X-Amz-Target=SageMaker.StopLabelingJob'] as const
}

export function getXAmzTargetSageMakerStopMonitoringScheduleKey() {
  return ['#X-Amz-Target=SageMaker.StopMonitoringSchedule'] as const
}

export function getXAmzTargetSageMakerStopNotebookInstanceKey() {
  return ['#X-Amz-Target=SageMaker.StopNotebookInstance'] as const
}

export function getXAmzTargetSageMakerStopPipelineExecutionKey() {
  return ['#X-Amz-Target=SageMaker.StopPipelineExecution'] as const
}

export function getXAmzTargetSageMakerStopProcessingJobKey() {
  return ['#X-Amz-Target=SageMaker.StopProcessingJob'] as const
}

export function getXAmzTargetSageMakerStopTrainingJobKey() {
  return ['#X-Amz-Target=SageMaker.StopTrainingJob'] as const
}

export function getXAmzTargetSageMakerStopTransformJobKey() {
  return ['#X-Amz-Target=SageMaker.StopTransformJob'] as const
}

export function getXAmzTargetSageMakerUpdateActionKey() {
  return ['#X-Amz-Target=SageMaker.UpdateAction'] as const
}

export function getXAmzTargetSageMakerUpdateAppImageConfigKey() {
  return ['#X-Amz-Target=SageMaker.UpdateAppImageConfig'] as const
}

export function getXAmzTargetSageMakerUpdateArtifactKey() {
  return ['#X-Amz-Target=SageMaker.UpdateArtifact'] as const
}

export function getXAmzTargetSageMakerUpdateCodeRepositoryKey() {
  return ['#X-Amz-Target=SageMaker.UpdateCodeRepository'] as const
}

export function getXAmzTargetSageMakerUpdateContextKey() {
  return ['#X-Amz-Target=SageMaker.UpdateContext'] as const
}

export function getXAmzTargetSageMakerUpdateDeviceFleetKey() {
  return ['#X-Amz-Target=SageMaker.UpdateDeviceFleet'] as const
}

export function getXAmzTargetSageMakerUpdateDevicesKey() {
  return ['#X-Amz-Target=SageMaker.UpdateDevices'] as const
}

export function getXAmzTargetSageMakerUpdateDomainKey() {
  return ['#X-Amz-Target=SageMaker.UpdateDomain'] as const
}

export function getXAmzTargetSageMakerUpdateEndpointKey() {
  return ['#X-Amz-Target=SageMaker.UpdateEndpoint'] as const
}

export function getXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesKey() {
  return ['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities'] as const
}

export function getXAmzTargetSageMakerUpdateExperimentKey() {
  return ['#X-Amz-Target=SageMaker.UpdateExperiment'] as const
}

export function getXAmzTargetSageMakerUpdateFeatureGroupKey() {
  return ['#X-Amz-Target=SageMaker.UpdateFeatureGroup'] as const
}

export function getXAmzTargetSageMakerUpdateFeatureMetadataKey() {
  return ['#X-Amz-Target=SageMaker.UpdateFeatureMetadata'] as const
}

export function getXAmzTargetSageMakerUpdateHubKey() {
  return ['#X-Amz-Target=SageMaker.UpdateHub'] as const
}

export function getXAmzTargetSageMakerUpdateImageKey() {
  return ['#X-Amz-Target=SageMaker.UpdateImage'] as const
}

export function getXAmzTargetSageMakerUpdateImageVersionKey() {
  return ['#X-Amz-Target=SageMaker.UpdateImageVersion'] as const
}

export function getXAmzTargetSageMakerUpdateInferenceExperimentKey() {
  return ['#X-Amz-Target=SageMaker.UpdateInferenceExperiment'] as const
}

export function getXAmzTargetSageMakerUpdateModelCardKey() {
  return ['#X-Amz-Target=SageMaker.UpdateModelCard'] as const
}

export function getXAmzTargetSageMakerUpdateModelPackageKey() {
  return ['#X-Amz-Target=SageMaker.UpdateModelPackage'] as const
}

export function getXAmzTargetSageMakerUpdateMonitoringAlertKey() {
  return ['#X-Amz-Target=SageMaker.UpdateMonitoringAlert'] as const
}

export function getXAmzTargetSageMakerUpdateMonitoringScheduleKey() {
  return ['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule'] as const
}

export function getXAmzTargetSageMakerUpdateNotebookInstanceKey() {
  return ['#X-Amz-Target=SageMaker.UpdateNotebookInstance'] as const
}

export function getXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigKey() {
  return ['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig'] as const
}

export function getXAmzTargetSageMakerUpdatePipelineKey() {
  return ['#X-Amz-Target=SageMaker.UpdatePipeline'] as const
}

export function getXAmzTargetSageMakerUpdatePipelineExecutionKey() {
  return ['#X-Amz-Target=SageMaker.UpdatePipelineExecution'] as const
}

export function getXAmzTargetSageMakerUpdateProjectKey() {
  return ['#X-Amz-Target=SageMaker.UpdateProject'] as const
}

export function getXAmzTargetSageMakerUpdateSpaceKey() {
  return ['#X-Amz-Target=SageMaker.UpdateSpace'] as const
}

export function getXAmzTargetSageMakerUpdateTrainingJobKey() {
  return ['#X-Amz-Target=SageMaker.UpdateTrainingJob'] as const
}

export function getXAmzTargetSageMakerUpdateTrialKey() {
  return ['#X-Amz-Target=SageMaker.UpdateTrial'] as const
}

export function getXAmzTargetSageMakerUpdateTrialComponentKey() {
  return ['#X-Amz-Target=SageMaker.UpdateTrialComponent'] as const
}

export function getXAmzTargetSageMakerUpdateUserProfileKey() {
  return ['#X-Amz-Target=SageMaker.UpdateUserProfile'] as const
}

export function getXAmzTargetSageMakerUpdateWorkforceKey() {
  return ['#X-Amz-Target=SageMaker.UpdateWorkforce'] as const
}

export function getXAmzTargetSageMakerUpdateWorkteamKey() {
  return ['#X-Amz-Target=SageMaker.UpdateWorkteam'] as const
}

export function getPostXAmzTargetSageMakerAddAssociationKey() {
  return [
    '#X-Amz-Target=SageMaker.AddAssociation',
    '/#X-Amz-Target=SageMaker.AddAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerAddAssociation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerAddAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.AddAssociation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerAddTagsKey() {
  return ['#X-Amz-Target=SageMaker.AddTags', '/#X-Amz-Target=SageMaker.AddTags', 'POST'] as const
}

export function usePostXAmzTargetSageMakerAddTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerAddTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.AddTags'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerAssociateTrialComponentKey() {
  return [
    '#X-Amz-Target=SageMaker.AssociateTrialComponent',
    '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerAssociateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerAssociateTrialComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.AssociateTrialComponent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerBatchDescribeModelPackageKey() {
  return [
    '#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
    '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerBatchDescribeModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerBatchDescribeModelPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.BatchDescribeModelPackage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateActionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAction',
    '/#X-Amz-Target=SageMaker.CreateAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAction'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateAlgorithmKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAlgorithm',
    '/#X-Amz-Target=SageMaker.CreateAlgorithm',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateAlgorithmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAlgorithm'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateAppKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateApp',
    '/#X-Amz-Target=SageMaker.CreateApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateApp'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateAppImageConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAppImageConfig',
    '/#X-Amz-Target=SageMaker.CreateAppImageConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateAppImageConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAppImageConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateArtifactKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateArtifact',
    '/#X-Amz-Target=SageMaker.CreateArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateArtifact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateArtifact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateAutoMLJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAutoMLJob',
    '/#X-Amz-Target=SageMaker.CreateAutoMLJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateAutoMLJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateAutoMLJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAutoMLJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateAutoMLJobV2Key() {
  return [
    '#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
    '/#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateAutoMLJobV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateAutoMLJobV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAutoMLJobV2'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateCodeRepositoryKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateCodeRepository',
    '/#X-Amz-Target=SageMaker.CreateCodeRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateCodeRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateCodeRepository'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateCompilationJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateCompilationJob',
    '/#X-Amz-Target=SageMaker.CreateCompilationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateCompilationJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateCompilationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateCompilationJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateContextKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateContext',
    '/#X-Amz-Target=SageMaker.CreateContext',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateContext'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateDataQualityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateDataQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateDataQualityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateDeviceFleetKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateDeviceFleet',
    '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateDeviceFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateDeviceFleet'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateDomainKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateDomain',
    '/#X-Amz-Target=SageMaker.CreateDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateDomain'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateEdgeDeploymentPlanKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
    '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateEdgeDeploymentPlan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateEdgeDeploymentPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateEdgeDeploymentStageKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateEdgeDeploymentStageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateEdgePackagingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
    '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateEdgePackagingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateEdgePackagingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEdgePackagingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateEndpointKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEndpoint',
    '/#X-Amz-Target=SageMaker.CreateEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateEndpointConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEndpointConfig',
    '/#X-Amz-Target=SageMaker.CreateEndpointConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateEndpointConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEndpointConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateExperiment',
    '/#X-Amz-Target=SageMaker.CreateExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateExperiment'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateFeatureGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateFeatureGroup',
    '/#X-Amz-Target=SageMaker.CreateFeatureGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateFeatureGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateFeatureGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateFlowDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateFlowDefinition',
    '/#X-Amz-Target=SageMaker.CreateFlowDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateFlowDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateFlowDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateFlowDefinition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateHubKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateHub',
    '/#X-Amz-Target=SageMaker.CreateHub',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateHubKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateHub'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateHumanTaskUiKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateHumanTaskUi',
    '/#X-Amz-Target=SageMaker.CreateHumanTaskUi',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateHumanTaskUi<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateHumanTaskUiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateHumanTaskUi'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateHyperParameterTuningJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateHyperParameterTuningJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateImageKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateImage',
    '/#X-Amz-Target=SageMaker.CreateImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateImage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateImageVersionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateImageVersion',
    '/#X-Amz-Target=SageMaker.CreateImageVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateImageVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateImageVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateInferenceExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateInferenceExperiment',
    '/#X-Amz-Target=SageMaker.CreateInferenceExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateInferenceExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateInferenceExperiment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateInferenceRecommendationsJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
    '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateInferenceRecommendationsJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateInferenceRecommendationsJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateLabelingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateLabelingJob',
    '/#X-Amz-Target=SageMaker.CreateLabelingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateLabelingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateLabelingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateLabelingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModel',
    '/#X-Amz-Target=SageMaker.CreateModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModel'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelBiasJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelBiasJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelBiasJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelCardKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelCard',
    '/#X-Amz-Target=SageMaker.CreateModelCard',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelCardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModelCard'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelCardExportJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelCardExportJob',
    '/#X-Amz-Target=SageMaker.CreateModelCardExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelCardExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelCardExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateModelCardExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelExplainabilityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelPackageKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelPackage',
    '/#X-Amz-Target=SageMaker.CreateModelPackage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModelPackage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelPackageGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelPackageGroup',
    '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelPackageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelPackageGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateModelPackageGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateModelQualityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateModelQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateModelQualityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateMonitoringScheduleKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateMonitoringScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateMonitoringSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateNotebookInstanceKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateNotebookInstance',
    '/#X-Amz-Target=SageMaker.CreateNotebookInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateNotebookInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateNotebookInstance'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreatePipelineKey() {
  return [
    '#X-Amz-Target=SageMaker.CreatePipeline',
    '/#X-Amz-Target=SageMaker.CreatePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreatePipeline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreatePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreatePipeline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreatePresignedDomainUrlKey() {
  return [
    '#X-Amz-Target=SageMaker.CreatePresignedDomainUrl',
    '/#X-Amz-Target=SageMaker.CreatePresignedDomainUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreatePresignedDomainUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreatePresignedDomainUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreatePresignedDomainUrl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlKey() {
  return [
    '#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
    '/#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateProcessingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateProcessingJob',
    '/#X-Amz-Target=SageMaker.CreateProcessingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateProcessingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateProcessingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateProcessingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateProjectKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateProject',
    '/#X-Amz-Target=SageMaker.CreateProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateProject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateProject'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateSpaceKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateSpace',
    '/#X-Amz-Target=SageMaker.CreateSpace',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateSpace'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateStudioLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
    '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateStudioLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateStudioLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateTrainingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTrainingJob',
    '/#X-Amz-Target=SageMaker.CreateTrainingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateTrainingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTrainingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateTransformJobKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTransformJob',
    '/#X-Amz-Target=SageMaker.CreateTransformJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateTransformJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateTransformJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTransformJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateTrialKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTrial',
    '/#X-Amz-Target=SageMaker.CreateTrial',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateTrialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTrial'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateTrialComponentKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTrialComponent',
    '/#X-Amz-Target=SageMaker.CreateTrialComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateTrialComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTrialComponent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateUserProfileKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateUserProfile',
    '/#X-Amz-Target=SageMaker.CreateUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateUserProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateWorkforceKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateWorkforce',
    '/#X-Amz-Target=SageMaker.CreateWorkforce',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateWorkforceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateWorkforce'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerCreateWorkteamKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateWorkteam',
    '/#X-Amz-Target=SageMaker.CreateWorkteam',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerCreateWorkteam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerCreateWorkteamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.CreateWorkteam'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteActionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAction',
    '/#X-Amz-Target=SageMaker.DeleteAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAction'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteAlgorithmKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAlgorithm',
    '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteAlgorithmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAlgorithm'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteAppKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteApp',
    '/#X-Amz-Target=SageMaker.DeleteApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteApp'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteAppImageConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAppImageConfig',
    '/#X-Amz-Target=SageMaker.DeleteAppImageConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteAppImageConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAppImageConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteArtifactKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteArtifact',
    '/#X-Amz-Target=SageMaker.DeleteArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteArtifact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteArtifact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteAssociationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAssociation',
    '/#X-Amz-Target=SageMaker.DeleteAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAssociation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteCodeRepositoryKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteCodeRepository',
    '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteCodeRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteCodeRepository'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteContextKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteContext',
    '/#X-Amz-Target=SageMaker.DeleteContext',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteContext'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteDataQualityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteDataQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteDataQualityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteDeviceFleetKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteDeviceFleet',
    '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteDeviceFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteDeviceFleet'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteDomainKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteDomain',
    '/#X-Amz-Target=SageMaker.DeleteDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteDomain'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteEdgeDeploymentPlanKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
    '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteEdgeDeploymentPlan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteEdgeDeploymentPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteEdgeDeploymentStageKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteEdgeDeploymentStageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteEndpointKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEndpoint',
    '/#X-Amz-Target=SageMaker.DeleteEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteEndpointConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEndpointConfig',
    '/#X-Amz-Target=SageMaker.DeleteEndpointConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteEndpointConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteEndpointConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteExperiment',
    '/#X-Amz-Target=SageMaker.DeleteExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteExperiment'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteFeatureGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteFeatureGroup',
    '/#X-Amz-Target=SageMaker.DeleteFeatureGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteFeatureGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteFeatureGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteFlowDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteFlowDefinition',
    '/#X-Amz-Target=SageMaker.DeleteFlowDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteFlowDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteFlowDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteFlowDefinition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteHubKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteHub',
    '/#X-Amz-Target=SageMaker.DeleteHub',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteHubKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteHub'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteHubContentKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteHubContent',
    '/#X-Amz-Target=SageMaker.DeleteHubContent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteHubContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteHubContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteHubContent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteHumanTaskUiKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
    '/#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteHumanTaskUi<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteHumanTaskUiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteHumanTaskUi'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteImageKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteImage',
    '/#X-Amz-Target=SageMaker.DeleteImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteImage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteImageVersionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteImageVersion',
    '/#X-Amz-Target=SageMaker.DeleteImageVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteImageVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteImageVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteInferenceExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
    '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteInferenceExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteInferenceExperiment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModel',
    '/#X-Amz-Target=SageMaker.DeleteModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModel'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelBiasJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelBiasJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelBiasJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelCardKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelCard',
    '/#X-Amz-Target=SageMaker.DeleteModelCard',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelCardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModelCard'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelPackageKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelPackage',
    '/#X-Amz-Target=SageMaker.DeleteModelPackage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModelPackage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelPackageGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
    '/#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelPackageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelPackageGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteModelPackageGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelPackageGroupPolicyKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
    '/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelPackageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelPackageGroupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteModelQualityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteModelQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteModelQualityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteMonitoringScheduleKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteMonitoringScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteMonitoringSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteNotebookInstanceKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteNotebookInstance',
    '/#X-Amz-Target=SageMaker.DeleteNotebookInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteNotebookInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteNotebookInstance'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeletePipelineKey() {
  return [
    '#X-Amz-Target=SageMaker.DeletePipeline',
    '/#X-Amz-Target=SageMaker.DeletePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeletePipeline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeletePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeletePipeline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteProjectKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteProject',
    '/#X-Amz-Target=SageMaker.DeleteProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteProject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteProject'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteSpaceKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteSpace',
    '/#X-Amz-Target=SageMaker.DeleteSpace',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteSpace'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteStudioLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteStudioLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteStudioLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteTagsKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteTags',
    '/#X-Amz-Target=SageMaker.DeleteTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteTags'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteTrialKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteTrial',
    '/#X-Amz-Target=SageMaker.DeleteTrial',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteTrialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteTrial'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteTrialComponentKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteTrialComponent',
    '/#X-Amz-Target=SageMaker.DeleteTrialComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteTrialComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteTrialComponent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteUserProfileKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteUserProfile',
    '/#X-Amz-Target=SageMaker.DeleteUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteUserProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteWorkforceKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteWorkforce',
    '/#X-Amz-Target=SageMaker.DeleteWorkforce',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteWorkforceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteWorkforce'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeleteWorkteamKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteWorkteam',
    '/#X-Amz-Target=SageMaker.DeleteWorkteam',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeleteWorkteam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeleteWorkteamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteWorkteam'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDeregisterDevicesKey() {
  return [
    '#X-Amz-Target=SageMaker.DeregisterDevices',
    '/#X-Amz-Target=SageMaker.DeregisterDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDeregisterDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDeregisterDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DeregisterDevices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeActionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAction',
    '/#X-Amz-Target=SageMaker.DescribeAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAction'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeAlgorithmKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAlgorithm',
    '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeAlgorithmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAlgorithm'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeAppKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeApp',
    '/#X-Amz-Target=SageMaker.DescribeApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeApp'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeAppImageConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAppImageConfig',
    '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeAppImageConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAppImageConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeArtifactKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeArtifact',
    '/#X-Amz-Target=SageMaker.DescribeArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeArtifact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeAutoMLJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAutoMLJob',
    '/#X-Amz-Target=SageMaker.DescribeAutoMLJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeAutoMLJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeAutoMLJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAutoMLJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeAutoMLJobV2Key() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
    '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeAutoMLJobV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeAutoMLJobV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeCodeRepositoryKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeCodeRepository',
    '/#X-Amz-Target=SageMaker.DescribeCodeRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeCodeRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeCodeRepository'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeCompilationJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeCompilationJob',
    '/#X-Amz-Target=SageMaker.DescribeCompilationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeCompilationJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeCompilationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeCompilationJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeContextKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeContext',
    '/#X-Amz-Target=SageMaker.DescribeContext',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeContext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeContext'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeDataQualityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeDataQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeDataQualityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeDeviceKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDevice',
    '/#X-Amz-Target=SageMaker.DescribeDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeDevice'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeDeviceFleetKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDeviceFleet',
    '/#X-Amz-Target=SageMaker.DescribeDeviceFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeDeviceFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeDeviceFleet'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeDomainKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDomain',
    '/#X-Amz-Target=SageMaker.DescribeDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeDomain'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeEdgeDeploymentPlanKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
    '/#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeEdgeDeploymentPlan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeEdgeDeploymentPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeEdgePackagingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
    '/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeEdgePackagingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeEdgePackagingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeEdgePackagingJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeEndpointKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEndpoint',
    '/#X-Amz-Target=SageMaker.DescribeEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeEndpointConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEndpointConfig',
    '/#X-Amz-Target=SageMaker.DescribeEndpointConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeEndpointConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeEndpointConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeExperiment',
    '/#X-Amz-Target=SageMaker.DescribeExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeExperiment'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeFeatureGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeFeatureGroup',
    '/#X-Amz-Target=SageMaker.DescribeFeatureGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeFeatureGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeFeatureGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeFeatureMetadataKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
    '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeFeatureMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeFeatureMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeFeatureMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeFlowDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeFlowDefinition',
    '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeFlowDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeFlowDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeFlowDefinition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeHubKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHub',
    '/#X-Amz-Target=SageMaker.DescribeHub',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeHubKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeHub'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeHubContentKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHubContent',
    '/#X-Amz-Target=SageMaker.DescribeHubContent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeHubContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeHubContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeHubContent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeHumanTaskUiKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
    '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeHumanTaskUi<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeHumanTaskUiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeHumanTaskUi'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeHyperParameterTuningJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeHyperParameterTuningJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeImageKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeImage',
    '/#X-Amz-Target=SageMaker.DescribeImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeImage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeImageVersionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeImageVersion',
    '/#X-Amz-Target=SageMaker.DescribeImageVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeImageVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeImageVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeInferenceExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
    '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeInferenceExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeInferenceExperiment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeInferenceRecommendationsJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
    '/#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeInferenceRecommendationsJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeInferenceRecommendationsJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeLabelingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeLabelingJob',
    '/#X-Amz-Target=SageMaker.DescribeLabelingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeLabelingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeLabelingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeLabelingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeLineageGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeLineageGroup',
    '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeLineageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeLineageGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeLineageGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModel',
    '/#X-Amz-Target=SageMaker.DescribeModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeModel'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelBiasJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelBiasJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelBiasJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelCardKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelCard',
    '/#X-Amz-Target=SageMaker.DescribeModelCard',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelCardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeModelCard'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelCardExportJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
    '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelCardExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelCardExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeModelCardExportJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelPackageKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelPackage',
    '/#X-Amz-Target=SageMaker.DescribeModelPackage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeModelPackage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelPackageGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
    '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelPackageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelPackageGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeModelPackageGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeModelQualityJobDefinitionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeModelQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeModelQualityJobDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeMonitoringScheduleKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeMonitoringScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeMonitoringSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeNotebookInstanceKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeNotebookInstance',
    '/#X-Amz-Target=SageMaker.DescribeNotebookInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeNotebookInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeNotebookInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribePipelineKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribePipeline',
    '/#X-Amz-Target=SageMaker.DescribePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribePipeline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribePipelineDefinitionForExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
    '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribePipelineDefinitionForExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribePipelineDefinitionForExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribePipelineExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribePipelineExecution',
    '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribePipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribePipelineExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribePipelineExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeProcessingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeProcessingJob',
    '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeProcessingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeProcessingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeProcessingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeProjectKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeProject',
    '/#X-Amz-Target=SageMaker.DescribeProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeProject'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeSpaceKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeSpace',
    '/#X-Amz-Target=SageMaker.DescribeSpace',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeSpace'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeStudioLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeStudioLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeStudioLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeSubscribedWorkteamKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
    '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeSubscribedWorkteam<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeSubscribedWorkteamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeTrainingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTrainingJob',
    '/#X-Amz-Target=SageMaker.DescribeTrainingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeTrainingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTrainingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeTransformJobKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTransformJob',
    '/#X-Amz-Target=SageMaker.DescribeTransformJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeTransformJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeTransformJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTransformJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeTrialKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTrial',
    '/#X-Amz-Target=SageMaker.DescribeTrial',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeTrialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTrial'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeTrialComponentKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTrialComponent',
    '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeTrialComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTrialComponent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeUserProfileKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeUserProfile',
    '/#X-Amz-Target=SageMaker.DescribeUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeUserProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeWorkforceKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeWorkforce',
    '/#X-Amz-Target=SageMaker.DescribeWorkforce',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeWorkforceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeWorkforce'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDescribeWorkteamKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeWorkteam',
    '/#X-Amz-Target=SageMaker.DescribeWorkteam',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDescribeWorkteam<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDescribeWorkteamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeWorkteam'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioKey() {
  return [
    '#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
    '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerDisassociateTrialComponentKey() {
  return [
    '#X-Amz-Target=SageMaker.DisassociateTrialComponent',
    '/#X-Amz-Target=SageMaker.DisassociateTrialComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerDisassociateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerDisassociateTrialComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.DisassociateTrialComponent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioKey() {
  return [
    '#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
    '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerGetDeviceFleetReportKey() {
  return [
    '#X-Amz-Target=SageMaker.GetDeviceFleetReport',
    '/#X-Amz-Target=SageMaker.GetDeviceFleetReport',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerGetDeviceFleetReport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerGetDeviceFleetReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.GetDeviceFleetReport'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerGetLineageGroupPolicyKey() {
  return [
    '#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
    '/#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerGetLineageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerGetLineageGroupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.GetLineageGroupPolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerGetModelPackageGroupPolicyKey() {
  return [
    '#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
    '/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerGetModelPackageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerGetModelPackageGroupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusKey() {
  return [
    '#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
    '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerGetSearchSuggestionsKey() {
  return [
    '#X-Amz-Target=SageMaker.GetSearchSuggestions',
    '/#X-Amz-Target=SageMaker.GetSearchSuggestions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerGetSearchSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerGetSearchSuggestionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.GetSearchSuggestions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerImportHubContentKey() {
  return [
    '#X-Amz-Target=SageMaker.ImportHubContent',
    '/#X-Amz-Target=SageMaker.ImportHubContent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerImportHubContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerImportHubContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ImportHubContent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListActionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListActions',
    '/#X-Amz-Target=SageMaker.ListActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListActions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListAlgorithmsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAlgorithms',
    '/#X-Amz-Target=SageMaker.ListAlgorithms',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListAlgorithmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListAlgorithms'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListAliasesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAliases',
    '/#X-Amz-Target=SageMaker.ListAliases',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListAliases'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListAppImageConfigsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAppImageConfigs',
    '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListAppImageConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListAppImageConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListAppImageConfigs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListAppsKey() {
  return ['#X-Amz-Target=SageMaker.ListApps', '/#X-Amz-Target=SageMaker.ListApps', 'POST'] as const
}

export function usePostXAmzTargetSageMakerListApps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListApps'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListArtifactsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListArtifacts',
    '/#X-Amz-Target=SageMaker.ListArtifacts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListArtifacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListArtifactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListArtifacts'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListAssociationsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAssociations',
    '/#X-Amz-Target=SageMaker.ListAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListAssociations'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListAutoMLJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAutoMLJobs',
    '/#X-Amz-Target=SageMaker.ListAutoMLJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListAutoMLJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListAutoMLJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListAutoMLJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListCandidatesForAutoMLJobKey() {
  return [
    '#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
    '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListCandidatesForAutoMLJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListCandidatesForAutoMLJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListCodeRepositoriesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListCodeRepositories',
    '/#X-Amz-Target=SageMaker.ListCodeRepositories',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListCodeRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListCodeRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListCodeRepositories'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListCompilationJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListCompilationJobs',
    '/#X-Amz-Target=SageMaker.ListCompilationJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListCompilationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListCompilationJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListCompilationJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListContextsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListContexts',
    '/#X-Amz-Target=SageMaker.ListContexts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListContexts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListContextsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListContexts'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListDataQualityJobDefinitionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListDataQualityJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListDataQualityJobDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListDeviceFleetsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDeviceFleets',
    '/#X-Amz-Target=SageMaker.ListDeviceFleets',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListDeviceFleets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListDeviceFleetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListDeviceFleets'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListDevicesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDevices',
    '/#X-Amz-Target=SageMaker.ListDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListDevices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListDomainsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDomains',
    '/#X-Amz-Target=SageMaker.ListDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListDomains'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListEdgeDeploymentPlansKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
    '/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListEdgeDeploymentPlans<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListEdgeDeploymentPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListEdgePackagingJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
    '/#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListEdgePackagingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListEdgePackagingJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListEdgePackagingJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListEndpointConfigsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEndpointConfigs',
    '/#X-Amz-Target=SageMaker.ListEndpointConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListEndpointConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListEndpointConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListEndpointConfigs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListEndpointsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEndpoints',
    '/#X-Amz-Target=SageMaker.ListEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListEndpoints'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListExperimentsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListExperiments',
    '/#X-Amz-Target=SageMaker.ListExperiments',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListExperimentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListExperiments'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListFeatureGroupsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListFeatureGroups',
    '/#X-Amz-Target=SageMaker.ListFeatureGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListFeatureGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListFeatureGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListFeatureGroups'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListFlowDefinitionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListFlowDefinitions',
    '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListFlowDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListFlowDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListFlowDefinitions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListHubContentVersionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHubContentVersions',
    '/#X-Amz-Target=SageMaker.ListHubContentVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListHubContentVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListHubContentVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListHubContentVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListHubContentsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHubContents',
    '/#X-Amz-Target=SageMaker.ListHubContents',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListHubContents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListHubContentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListHubContents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListHubsKey() {
  return ['#X-Amz-Target=SageMaker.ListHubs', '/#X-Amz-Target=SageMaker.ListHubs', 'POST'] as const
}

export function usePostXAmzTargetSageMakerListHubs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListHubsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListHubs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListHumanTaskUisKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHumanTaskUis',
    '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListHumanTaskUis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListHumanTaskUisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListHumanTaskUis'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListHyperParameterTuningJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
    '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListHyperParameterTuningJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListHyperParameterTuningJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListImageVersionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListImageVersions',
    '/#X-Amz-Target=SageMaker.ListImageVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListImageVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListImageVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListImageVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListImagesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListImages',
    '/#X-Amz-Target=SageMaker.ListImages',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListImages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListImages'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListInferenceExperimentsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListInferenceExperiments',
    '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListInferenceExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListInferenceExperimentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListInferenceExperiments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListInferenceRecommendationsJobStepsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
    '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListInferenceRecommendationsJobSteps<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListInferenceRecommendationsJobStepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListInferenceRecommendationsJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
    '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListInferenceRecommendationsJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListInferenceRecommendationsJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListLabelingJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListLabelingJobs',
    '/#X-Amz-Target=SageMaker.ListLabelingJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListLabelingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListLabelingJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListLabelingJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListLabelingJobsForWorkteamKey() {
  return [
    '#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
    '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListLabelingJobsForWorkteam<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListLabelingJobsForWorkteamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListLineageGroupsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListLineageGroups',
    '/#X-Amz-Target=SageMaker.ListLineageGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListLineageGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListLineageGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListLineageGroups'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelBiasJobDefinitionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelBiasJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelBiasJobDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelCardExportJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelCardExportJobs',
    '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelCardExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelCardExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListModelCardExportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelCardVersionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelCardVersions',
    '/#X-Amz-Target=SageMaker.ListModelCardVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelCardVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelCardVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelCardVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelCardsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelCards',
    '/#X-Amz-Target=SageMaker.ListModelCards',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelCards<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelCards'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelExplainabilityJobDefinitionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelExplainabilityJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelExplainabilityJobDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelMetadataKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelMetadata',
    '/#X-Amz-Target=SageMaker.ListModelMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelPackageGroupsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelPackageGroups',
    '/#X-Amz-Target=SageMaker.ListModelPackageGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelPackageGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelPackageGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelPackageGroups'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelPackagesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelPackages',
    '/#X-Amz-Target=SageMaker.ListModelPackages',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelPackages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelPackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelPackages'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelQualityJobDefinitionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModelQualityJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelQualityJobDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListModelsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModels',
    '/#X-Amz-Target=SageMaker.ListModels',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListModels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListModels'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListMonitoringAlertHistoryKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
    '/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListMonitoringAlertHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListMonitoringAlertHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListMonitoringAlertHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListMonitoringAlertsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListMonitoringAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListMonitoringAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListMonitoringAlerts'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListMonitoringExecutionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringExecutions',
    '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListMonitoringExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListMonitoringExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListMonitoringExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListMonitoringSchedulesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringSchedules',
    '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListMonitoringSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListMonitoringSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListMonitoringSchedules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
    '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListNotebookInstancesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListNotebookInstances',
    '/#X-Amz-Target=SageMaker.ListNotebookInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListNotebookInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListNotebookInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListNotebookInstances'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListPipelineExecutionStepsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
    '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListPipelineExecutionSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListPipelineExecutionStepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListPipelineExecutionSteps'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListPipelineExecutionsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelineExecutions',
    '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListPipelineExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListPipelineExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListPipelineExecutions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListPipelineParametersForExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListPipelineParametersForExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListPipelineParametersForExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListPipelineParametersForExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListPipelinesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelines',
    '/#X-Amz-Target=SageMaker.ListPipelines',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListPipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListPipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListPipelines'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListProcessingJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListProcessingJobs',
    '/#X-Amz-Target=SageMaker.ListProcessingJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListProcessingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListProcessingJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListProcessingJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListProjectsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListProjects',
    '/#X-Amz-Target=SageMaker.ListProjects',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListProjects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListProjects'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListSpacesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListSpaces',
    '/#X-Amz-Target=SageMaker.ListSpaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListSpaces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListSpacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListSpaces'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListStageDevicesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListStageDevices',
    '/#X-Amz-Target=SageMaker.ListStageDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListStageDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListStageDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListStageDevices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListStudioLifecycleConfigsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
    '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListStudioLifecycleConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListStudioLifecycleConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListSubscribedWorkteamsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
    '/#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListSubscribedWorkteams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListSubscribedWorkteamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListSubscribedWorkteams'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListTagsKey() {
  return ['#X-Amz-Target=SageMaker.ListTags', '/#X-Amz-Target=SageMaker.ListTags', 'POST'] as const
}

export function usePostXAmzTargetSageMakerListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListTags'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListTrainingJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrainingJobs',
    '/#X-Amz-Target=SageMaker.ListTrainingJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListTrainingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListTrainingJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListTrainingJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListTransformJobsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTransformJobs',
    '/#X-Amz-Target=SageMaker.ListTransformJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListTransformJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListTransformJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListTransformJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListTrialComponentsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrialComponents',
    '/#X-Amz-Target=SageMaker.ListTrialComponents',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListTrialComponents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListTrialComponentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListTrialComponents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListTrialsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrials',
    '/#X-Amz-Target=SageMaker.ListTrials',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListTrials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListTrialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListTrials'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListUserProfilesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListUserProfiles',
    '/#X-Amz-Target=SageMaker.ListUserProfiles',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListUserProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListUserProfiles'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListWorkforcesKey() {
  return [
    '#X-Amz-Target=SageMaker.ListWorkforces',
    '/#X-Amz-Target=SageMaker.ListWorkforces',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListWorkforces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListWorkforcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListWorkforces'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerListWorkteamsKey() {
  return [
    '#X-Amz-Target=SageMaker.ListWorkteams',
    '/#X-Amz-Target=SageMaker.ListWorkteams',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerListWorkteams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerListWorkteamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.ListWorkteams'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerPutModelPackageGroupPolicyKey() {
  return [
    '#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
    '/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerPutModelPackageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerPutModelPackageGroupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerQueryLineageKey() {
  return [
    '#X-Amz-Target=SageMaker.QueryLineage',
    '/#X-Amz-Target=SageMaker.QueryLineage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerQueryLineage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerQueryLineageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.QueryLineage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerRegisterDevicesKey() {
  return [
    '#X-Amz-Target=SageMaker.RegisterDevices',
    '/#X-Amz-Target=SageMaker.RegisterDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerRegisterDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerRegisterDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.RegisterDevices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerRenderUiTemplateKey() {
  return [
    '#X-Amz-Target=SageMaker.RenderUiTemplate',
    '/#X-Amz-Target=SageMaker.RenderUiTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerRenderUiTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerRenderUiTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.RenderUiTemplate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerRetryPipelineExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.RetryPipelineExecution',
    '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerRetryPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerRetryPipelineExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.RetryPipelineExecution'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerSearchKey() {
  return ['#X-Amz-Target=SageMaker.Search', '/#X-Amz-Target=SageMaker.Search', 'POST'] as const
}

export function usePostXAmzTargetSageMakerSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.Search'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerSendPipelineExecutionStepFailureKey() {
  return [
    '#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
    '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerSendPipelineExecutionStepFailure<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerSendPipelineExecutionStepFailureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerSendPipelineExecutionStepSuccessKey() {
  return [
    '#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
    '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerSendPipelineExecutionStepSuccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerSendPipelineExecutionStepSuccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStartEdgeDeploymentStageKey() {
  return [
    '#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStartEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStartEdgeDeploymentStageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StartEdgeDeploymentStage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStartInferenceExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.StartInferenceExperiment',
    '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStartInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStartInferenceExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StartInferenceExperiment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStartMonitoringScheduleKey() {
  return [
    '#X-Amz-Target=SageMaker.StartMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.StartMonitoringSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStartMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStartMonitoringScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StartMonitoringSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStartNotebookInstanceKey() {
  return [
    '#X-Amz-Target=SageMaker.StartNotebookInstance',
    '/#X-Amz-Target=SageMaker.StartNotebookInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStartNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStartNotebookInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StartNotebookInstance'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStartPipelineExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.StartPipelineExecution',
    '/#X-Amz-Target=SageMaker.StartPipelineExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStartPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStartPipelineExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StartPipelineExecution'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopAutoMLJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopAutoMLJob',
    '/#X-Amz-Target=SageMaker.StopAutoMLJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopAutoMLJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopAutoMLJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopAutoMLJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopCompilationJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopCompilationJob',
    '/#X-Amz-Target=SageMaker.StopCompilationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopCompilationJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopCompilationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopCompilationJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopEdgeDeploymentStageKey() {
  return [
    '#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopEdgeDeploymentStageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StopEdgeDeploymentStage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopEdgePackagingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopEdgePackagingJob',
    '/#X-Amz-Target=SageMaker.StopEdgePackagingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopEdgePackagingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopEdgePackagingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopEdgePackagingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopHyperParameterTuningJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopHyperParameterTuningJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StopHyperParameterTuningJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopInferenceExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.StopInferenceExperiment',
    '/#X-Amz-Target=SageMaker.StopInferenceExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopInferenceExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StopInferenceExperiment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopInferenceRecommendationsJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
    '/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopInferenceRecommendationsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopInferenceRecommendationsJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopLabelingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopLabelingJob',
    '/#X-Amz-Target=SageMaker.StopLabelingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopLabelingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopLabelingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopLabelingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopMonitoringScheduleKey() {
  return [
    '#X-Amz-Target=SageMaker.StopMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopMonitoringScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopMonitoringSchedule'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopNotebookInstanceKey() {
  return [
    '#X-Amz-Target=SageMaker.StopNotebookInstance',
    '/#X-Amz-Target=SageMaker.StopNotebookInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopNotebookInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopNotebookInstance'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopPipelineExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.StopPipelineExecution',
    '/#X-Amz-Target=SageMaker.StopPipelineExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopPipelineExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopPipelineExecution'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopProcessingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopProcessingJob',
    '/#X-Amz-Target=SageMaker.StopProcessingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopProcessingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopProcessingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopProcessingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopTrainingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopTrainingJob',
    '/#X-Amz-Target=SageMaker.StopTrainingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopTrainingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopTrainingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerStopTransformJobKey() {
  return [
    '#X-Amz-Target=SageMaker.StopTransformJob',
    '/#X-Amz-Target=SageMaker.StopTransformJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerStopTransformJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerStopTransformJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.StopTransformJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateActionKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateAction',
    '/#X-Amz-Target=SageMaker.UpdateAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateAction'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateAppImageConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateAppImageConfig',
    '/#X-Amz-Target=SageMaker.UpdateAppImageConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateAppImageConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateAppImageConfig'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateArtifactKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateArtifact',
    '/#X-Amz-Target=SageMaker.UpdateArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateArtifact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateArtifact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateCodeRepositoryKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateCodeRepository',
    '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateCodeRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateCodeRepository'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateContextKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateContext',
    '/#X-Amz-Target=SageMaker.UpdateContext',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateContext'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateDeviceFleetKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateDeviceFleet',
    '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateDeviceFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateDeviceFleet'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateDevicesKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateDevices',
    '/#X-Amz-Target=SageMaker.UpdateDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateDevices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateDomainKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateDomain',
    '/#X-Amz-Target=SageMaker.UpdateDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateDomain'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateEndpointKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateEndpoint',
    '/#X-Amz-Target=SageMaker.UpdateEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
    '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateExperiment',
    '/#X-Amz-Target=SageMaker.UpdateExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateExperiment'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateFeatureGroupKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateFeatureGroup',
    '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateFeatureGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateFeatureGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateFeatureMetadataKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
    '/#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateFeatureMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateFeatureMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateFeatureMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateHubKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateHub',
    '/#X-Amz-Target=SageMaker.UpdateHub',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateHubKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateHub'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateImageKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateImage',
    '/#X-Amz-Target=SageMaker.UpdateImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateImage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateImageVersionKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateImageVersion',
    '/#X-Amz-Target=SageMaker.UpdateImageVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateImageVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateImageVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateInferenceExperimentKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
    '/#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateInferenceExperimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.UpdateInferenceExperiment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateModelCardKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateModelCard',
    '/#X-Amz-Target=SageMaker.UpdateModelCard',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateModelCardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateModelCard'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateModelPackageKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateModelPackage',
    '/#X-Amz-Target=SageMaker.UpdateModelPackage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateModelPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateModelPackage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateMonitoringAlertKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
    '/#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateMonitoringAlert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateMonitoringAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateMonitoringAlert'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateMonitoringScheduleKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateMonitoringScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.UpdateMonitoringSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateNotebookInstanceKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateNotebookInstance',
    '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateNotebookInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateNotebookInstance'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdatePipelineKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdatePipeline',
    '/#X-Amz-Target=SageMaker.UpdatePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdatePipeline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdatePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdatePipeline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdatePipelineExecutionKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdatePipelineExecution',
    '/#X-Amz-Target=SageMaker.UpdatePipelineExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdatePipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdatePipelineExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SageMaker.UpdatePipelineExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateProjectKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateProject',
    '/#X-Amz-Target=SageMaker.UpdateProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateProject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateProject'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateSpaceKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateSpace',
    '/#X-Amz-Target=SageMaker.UpdateSpace',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateSpace'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateTrainingJobKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateTrainingJob',
    '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateTrainingJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateTrainingJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateTrialKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateTrial',
    '/#X-Amz-Target=SageMaker.UpdateTrial',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateTrialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateTrial'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateTrialComponentKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateTrialComponent',
    '/#X-Amz-Target=SageMaker.UpdateTrialComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateTrialComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateTrialComponent'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateUserProfileKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateUserProfile',
    '/#X-Amz-Target=SageMaker.UpdateUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateUserProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateWorkforceKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateWorkforce',
    '/#X-Amz-Target=SageMaker.UpdateWorkforce',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateWorkforceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateWorkforce'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSageMakerUpdateWorkteamKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateWorkteam',
    '/#X-Amz-Target=SageMaker.UpdateWorkteam',
    'POST',
  ] as const
}

export function usePostXAmzTargetSageMakerUpdateWorkteam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSageMakerUpdateWorkteamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateWorkteam'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
