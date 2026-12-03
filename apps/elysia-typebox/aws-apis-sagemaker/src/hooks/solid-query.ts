import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetSageMakerAddAssociationMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.AddAssociation',
    '/#X-Amz-Target=SageMaker.AddAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerAddAssociationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerAddAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.AddAssociation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerAddAssociation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.AddAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerAddAssociationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerAddTagsMutationKey() {
  return ['#X-Amz-Target=SageMaker.AddTags', '/#X-Amz-Target=SageMaker.AddTags', 'POST'] as const
}

export function getPostXAmzTargetSageMakerAddTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerAddTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.AddTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerAddTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.AddTags']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerAddTagsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerAssociateTrialComponentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.AssociateTrialComponent',
    '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerAssociateTrialComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerAssociateTrialComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.AssociateTrialComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerAssociateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.AssociateTrialComponent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerAssociateTrialComponentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerBatchDescribeModelPackageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
    '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerBatchDescribeModelPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerBatchDescribeModelPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.BatchDescribeModelPackage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerBatchDescribeModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.BatchDescribeModelPackage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerBatchDescribeModelPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateActionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAction',
    '/#X-Amz-Target=SageMaker.CreateAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAction']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateActionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateAlgorithmMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAlgorithm',
    '/#X-Amz-Target=SageMaker.CreateAlgorithm',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateAlgorithmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateAlgorithmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAlgorithm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAlgorithm']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateAlgorithmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateAppMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateApp',
    '/#X-Amz-Target=SageMaker.CreateApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateAppMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateApp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateApp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateAppMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateAppImageConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAppImageConfig',
    '/#X-Amz-Target=SageMaker.CreateAppImageConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateAppImageConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateAppImageConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAppImageConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAppImageConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateAppImageConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateArtifactMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateArtifact',
    '/#X-Amz-Target=SageMaker.CreateArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateArtifactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateArtifact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateArtifact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateArtifactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateAutoMLJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAutoMLJob',
    '/#X-Amz-Target=SageMaker.CreateAutoMLJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateAutoMLJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateAutoMLJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAutoMLJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateAutoMLJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateAutoMLJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateAutoMLJobV2MutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
    '/#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateAutoMLJobV2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateAutoMLJobV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateAutoMLJobV2'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateAutoMLJobV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateAutoMLJobV2']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateAutoMLJobV2MutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateCodeRepositoryMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateCodeRepository',
    '/#X-Amz-Target=SageMaker.CreateCodeRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateCodeRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateCodeRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateCodeRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCodeRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateCodeRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateCompilationJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateCompilationJob',
    '/#X-Amz-Target=SageMaker.CreateCompilationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateCompilationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateCompilationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateCompilationJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateCompilationJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateCompilationJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateCompilationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateContextMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateContext',
    '/#X-Amz-Target=SageMaker.CreateContext',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateContextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateContext'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateContext']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateContextMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateDataQualityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateDataQualityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateDataQualityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateDataQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerCreateDataQualityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateDeviceFleetMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateDeviceFleet',
    '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateDeviceFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateDeviceFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateDeviceFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateDeviceFleet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateDeviceFleetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateDomainMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateDomain',
    '/#X-Amz-Target=SageMaker.CreateDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateDomain']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateEdgeDeploymentPlanMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
    '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateEdgeDeploymentPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateEdgeDeploymentPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateEdgeDeploymentPlan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateEdgeDeploymentPlanMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateEdgeDeploymentStageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateEdgeDeploymentStageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateEdgeDeploymentStageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateEdgeDeploymentStageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateEdgePackagingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
    '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateEdgePackagingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateEdgePackagingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEdgePackagingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateEdgePackagingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEdgePackagingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateEdgePackagingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateEndpointMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEndpoint',
    '/#X-Amz-Target=SageMaker.CreateEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateEndpointConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateEndpointConfig',
    '/#X-Amz-Target=SageMaker.CreateEndpointConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateEndpointConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateEndpointConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateEndpointConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateEndpointConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateEndpointConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateExperiment',
    '/#X-Amz-Target=SageMaker.CreateExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateExperiment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateFeatureGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateFeatureGroup',
    '/#X-Amz-Target=SageMaker.CreateFeatureGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateFeatureGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateFeatureGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateFeatureGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFeatureGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateFeatureGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateFlowDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateFlowDefinition',
    '/#X-Amz-Target=SageMaker.CreateFlowDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateFlowDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateFlowDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateFlowDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateFlowDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateFlowDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateFlowDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateHubMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateHub',
    '/#X-Amz-Target=SageMaker.CreateHub',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateHubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateHubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateHub'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHub']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateHubMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateHumanTaskUiMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateHumanTaskUi',
    '/#X-Amz-Target=SageMaker.CreateHumanTaskUi',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateHumanTaskUiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateHumanTaskUiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateHumanTaskUi'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateHumanTaskUi<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHumanTaskUi']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateHumanTaskUiMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateHyperParameterTuningJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateHyperParameterTuningJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateHyperParameterTuningJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateHyperParameterTuningJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateImageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateImage',
    '/#X-Amz-Target=SageMaker.CreateImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateImage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImage']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateImageVersionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateImageVersion',
    '/#X-Amz-Target=SageMaker.CreateImageVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateImageVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateImageVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateImageVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateImageVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateImageVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateInferenceExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateInferenceExperiment',
    '/#X-Amz-Target=SageMaker.CreateInferenceExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateInferenceExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateInferenceExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateInferenceExperiment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateInferenceExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateInferenceRecommendationsJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
    '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateInferenceRecommendationsJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateInferenceRecommendationsJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateInferenceRecommendationsJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerCreateInferenceRecommendationsJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateLabelingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateLabelingJob',
    '/#X-Amz-Target=SageMaker.CreateLabelingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateLabelingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateLabelingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateLabelingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateLabelingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateLabelingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateLabelingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModel',
    '/#X-Amz-Target=SageMaker.CreateModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModel']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateModelMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelBiasJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelBiasJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelBiasJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelBiasJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateModelBiasJobDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelCardMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelCard',
    '/#X-Amz-Target=SageMaker.CreateModelCard',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelCardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModelCard'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelCard']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateModelCardMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelCardExportJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelCardExportJob',
    '/#X-Amz-Target=SageMaker.CreateModelCardExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelCardExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelCardExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModelCardExportJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelCardExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelCardExportJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateModelCardExportJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelPackageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelPackage',
    '/#X-Amz-Target=SageMaker.CreateModelPackage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModelPackage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateModelPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelPackageGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelPackageGroup',
    '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelPackageGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelPackageGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateModelPackageGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelPackageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelPackageGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateModelPackageGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateModelQualityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateModelQualityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateModelQualityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateModelQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerCreateModelQualityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateMonitoringScheduleMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateMonitoringScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateMonitoringScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateMonitoringSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateMonitoringSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateMonitoringScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateNotebookInstanceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateNotebookInstance',
    '/#X-Amz-Target=SageMaker.CreateNotebookInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateNotebookInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateNotebookInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateNotebookInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateNotebookInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreatePipelineMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreatePipeline',
    '/#X-Amz-Target=SageMaker.CreatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreatePipelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreatePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreatePipeline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePipeline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreatePipelineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreatePresignedDomainUrlMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreatePresignedDomainUrl',
    '/#X-Amz-Target=SageMaker.CreatePresignedDomainUrl',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreatePresignedDomainUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreatePresignedDomainUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreatePresignedDomainUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedDomainUrl']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreatePresignedDomainUrlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
    '/#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateProcessingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateProcessingJob',
    '/#X-Amz-Target=SageMaker.CreateProcessingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateProcessingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateProcessingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateProcessingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateProcessingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateProcessingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateProcessingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateProjectMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateProject',
    '/#X-Amz-Target=SageMaker.CreateProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateProject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateProject']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateProjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateSpaceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateSpace',
    '/#X-Amz-Target=SageMaker.CreateSpace',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateSpaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateSpace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateSpace']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateSpaceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateStudioLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
    '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateStudioLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateStudioLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateStudioLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateStudioLifecycleConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateTrainingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTrainingJob',
    '/#X-Amz-Target=SageMaker.CreateTrainingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateTrainingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateTrainingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTrainingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrainingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateTrainingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateTransformJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTransformJob',
    '/#X-Amz-Target=SageMaker.CreateTransformJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateTransformJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateTransformJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTransformJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateTransformJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTransformJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateTransformJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateTrialMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTrial',
    '/#X-Amz-Target=SageMaker.CreateTrial',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateTrialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTrial'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrial']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateTrialMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateTrialComponentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateTrialComponent',
    '/#X-Amz-Target=SageMaker.CreateTrialComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateTrialComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateTrialComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateTrialComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateTrialComponent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateTrialComponentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateUserProfileMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateUserProfile',
    '/#X-Amz-Target=SageMaker.CreateUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateUserProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateUserProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateUserProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateWorkforceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateWorkforce',
    '/#X-Amz-Target=SageMaker.CreateWorkforce',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateWorkforceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateWorkforceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateWorkforce'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateWorkforce']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateWorkforceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerCreateWorkteamMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.CreateWorkteam',
    '/#X-Amz-Target=SageMaker.CreateWorkteam',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerCreateWorkteamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerCreateWorkteamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.CreateWorkteam'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerCreateWorkteam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.CreateWorkteam']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerCreateWorkteamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteActionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAction',
    '/#X-Amz-Target=SageMaker.DeleteAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAction']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteActionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteAlgorithmMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAlgorithm',
    '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteAlgorithmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteAlgorithmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAlgorithm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAlgorithm']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteAlgorithmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteAppMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteApp',
    '/#X-Amz-Target=SageMaker.DeleteApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteAppMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteApp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteApp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteAppMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteAppImageConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAppImageConfig',
    '/#X-Amz-Target=SageMaker.DeleteAppImageConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteAppImageConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteAppImageConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAppImageConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAppImageConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteAppImageConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteArtifactMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteArtifact',
    '/#X-Amz-Target=SageMaker.DeleteArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteArtifactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteArtifact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteArtifact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteArtifactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteAssociationMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteAssociation',
    '/#X-Amz-Target=SageMaker.DeleteAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteAssociation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteAssociationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteCodeRepositoryMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteCodeRepository',
    '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteCodeRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteCodeRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteCodeRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteCodeRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteCodeRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteContextMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteContext',
    '/#X-Amz-Target=SageMaker.DeleteContext',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteContextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteContext'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteContext']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteContextMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteDataQualityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteDataQualityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteDataQualityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteDataQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDeleteDataQualityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteDeviceFleetMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteDeviceFleet',
    '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteDeviceFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteDeviceFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteDeviceFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteDeviceFleet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteDeviceFleetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteDomainMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteDomain',
    '/#X-Amz-Target=SageMaker.DeleteDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteDomain']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteEdgeDeploymentPlanMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
    '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteEdgeDeploymentPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteEdgeDeploymentPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteEdgeDeploymentPlan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteEdgeDeploymentPlanMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteEdgeDeploymentStageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteEdgeDeploymentStageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteEdgeDeploymentStageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteEdgeDeploymentStageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteEndpointMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEndpoint',
    '/#X-Amz-Target=SageMaker.DeleteEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteEndpointConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteEndpointConfig',
    '/#X-Amz-Target=SageMaker.DeleteEndpointConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteEndpointConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteEndpointConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteEndpointConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteEndpointConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteEndpointConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteExperiment',
    '/#X-Amz-Target=SageMaker.DeleteExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteExperiment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteFeatureGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteFeatureGroup',
    '/#X-Amz-Target=SageMaker.DeleteFeatureGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteFeatureGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteFeatureGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteFeatureGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFeatureGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteFeatureGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteFlowDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteFlowDefinition',
    '/#X-Amz-Target=SageMaker.DeleteFlowDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteFlowDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteFlowDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteFlowDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteFlowDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteFlowDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteFlowDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteHubMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteHub',
    '/#X-Amz-Target=SageMaker.DeleteHub',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteHubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteHubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteHub'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHub']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteHubMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteHubContentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteHubContent',
    '/#X-Amz-Target=SageMaker.DeleteHubContent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteHubContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteHubContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteHubContent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteHubContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteHubContent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteHubContentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteHumanTaskUiMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
    '/#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteHumanTaskUiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteHumanTaskUiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteHumanTaskUi'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteHumanTaskUi<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteHumanTaskUi']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteHumanTaskUiMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteImageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteImage',
    '/#X-Amz-Target=SageMaker.DeleteImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteImage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImage']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteImageVersionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteImageVersion',
    '/#X-Amz-Target=SageMaker.DeleteImageVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteImageVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteImageVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteImageVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteImageVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteImageVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteInferenceExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
    '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteInferenceExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteInferenceExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteInferenceExperiment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteInferenceExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteInferenceExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModel',
    '/#X-Amz-Target=SageMaker.DeleteModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModel']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteModelMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelBiasJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelBiasJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelBiasJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelBiasJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteModelBiasJobDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelCardMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelCard',
    '/#X-Amz-Target=SageMaker.DeleteModelCard',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelCardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModelCard'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelCard']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteModelCardMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelPackageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelPackage',
    '/#X-Amz-Target=SageMaker.DeleteModelPackage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModelPackage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteModelPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelPackageGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
    '/#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelPackageGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelPackageGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteModelPackageGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelPackageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteModelPackageGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelPackageGroupPolicyMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
    '/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelPackageGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelPackageGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelPackageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteModelPackageGroupPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteModelQualityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteModelQualityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteModelQualityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteModelQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDeleteModelQualityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteMonitoringScheduleMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteMonitoringScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteMonitoringScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteMonitoringSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteMonitoringScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteNotebookInstanceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteNotebookInstance',
    '/#X-Amz-Target=SageMaker.DeleteNotebookInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteNotebookInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteNotebookInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteNotebookInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteNotebookInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeletePipelineMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeletePipeline',
    '/#X-Amz-Target=SageMaker.DeletePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeletePipelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeletePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeletePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeletePipeline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeletePipeline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeletePipelineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteProjectMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteProject',
    '/#X-Amz-Target=SageMaker.DeleteProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteProject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteProject']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteProjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteSpaceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteSpace',
    '/#X-Amz-Target=SageMaker.DeleteSpace',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteSpaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteSpace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteSpace']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteSpaceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteStudioLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteStudioLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteStudioLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteStudioLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteStudioLifecycleConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteTagsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteTags',
    '/#X-Amz-Target=SageMaker.DeleteTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTags']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteTagsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteTrialMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteTrial',
    '/#X-Amz-Target=SageMaker.DeleteTrial',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteTrialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteTrial'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrial']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteTrialMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteTrialComponentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteTrialComponent',
    '/#X-Amz-Target=SageMaker.DeleteTrialComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteTrialComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteTrialComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteTrialComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteTrialComponent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteTrialComponentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteUserProfileMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteUserProfile',
    '/#X-Amz-Target=SageMaker.DeleteUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteUserProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteUserProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteUserProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteWorkforceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteWorkforce',
    '/#X-Amz-Target=SageMaker.DeleteWorkforce',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteWorkforceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteWorkforceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteWorkforce'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteWorkforce']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteWorkforceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeleteWorkteamMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeleteWorkteam',
    '/#X-Amz-Target=SageMaker.DeleteWorkteam',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeleteWorkteamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeleteWorkteamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeleteWorkteam'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeleteWorkteam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeleteWorkteam']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeleteWorkteamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDeregisterDevicesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DeregisterDevices',
    '/#X-Amz-Target=SageMaker.DeregisterDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDeregisterDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDeregisterDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DeregisterDevices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDeregisterDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DeregisterDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDeregisterDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeActionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAction',
    '/#X-Amz-Target=SageMaker.DescribeAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeActionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeAlgorithmMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAlgorithm',
    '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeAlgorithmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeAlgorithmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAlgorithm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeAlgorithm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAlgorithm']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeAlgorithmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeAppMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeApp',
    '/#X-Amz-Target=SageMaker.DescribeApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeAppMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeApp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeApp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeApp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeAppMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeAppImageConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAppImageConfig',
    '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeAppImageConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeAppImageConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAppImageConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAppImageConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeAppImageConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeArtifactMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeArtifact',
    '/#X-Amz-Target=SageMaker.DescribeArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeArtifact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeArtifactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeAutoMLJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAutoMLJob',
    '/#X-Amz-Target=SageMaker.DescribeAutoMLJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeAutoMLJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeAutoMLJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAutoMLJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeAutoMLJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeAutoMLJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeAutoMLJobV2MutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
    '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeAutoMLJobV2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeAutoMLJobV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeAutoMLJobV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeAutoMLJobV2']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeAutoMLJobV2MutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeCodeRepositoryMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeCodeRepository',
    '/#X-Amz-Target=SageMaker.DescribeCodeRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeCodeRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeCodeRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeCodeRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCodeRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeCodeRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeCompilationJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeCompilationJob',
    '/#X-Amz-Target=SageMaker.DescribeCompilationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeCompilationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeCompilationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeCompilationJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeCompilationJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeCompilationJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeCompilationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeContextMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeContext',
    '/#X-Amz-Target=SageMaker.DescribeContext',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeContextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeContext'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeContext<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeContext']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeContextMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeDataQualityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeDataQualityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeDataQualityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeDataQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeDataQualityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeDeviceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDevice',
    '/#X-Amz-Target=SageMaker.DescribeDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeDevice'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeDeviceFleetMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDeviceFleet',
    '/#X-Amz-Target=SageMaker.DescribeDeviceFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeDeviceFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeDeviceFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeDeviceFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDeviceFleet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeDeviceFleetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeDomainMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeDomain',
    '/#X-Amz-Target=SageMaker.DescribeDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeEdgeDeploymentPlanMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
    '/#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeEdgeDeploymentPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeEdgeDeploymentPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeEdgeDeploymentPlan<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeEdgeDeploymentPlanMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeEdgePackagingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
    '/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeEdgePackagingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeEdgePackagingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeEdgePackagingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEdgePackagingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeEdgePackagingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeEndpointMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEndpoint',
    '/#X-Amz-Target=SageMaker.DescribeEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeEndpointConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeEndpointConfig',
    '/#X-Amz-Target=SageMaker.DescribeEndpointConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeEndpointConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeEndpointConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeEndpointConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeEndpointConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeEndpointConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeExperiment',
    '/#X-Amz-Target=SageMaker.DescribeExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeExperiment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeFeatureGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeFeatureGroup',
    '/#X-Amz-Target=SageMaker.DescribeFeatureGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeFeatureGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeFeatureGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeFeatureGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeFeatureGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeFeatureMetadataMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
    '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeFeatureMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeFeatureMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeFeatureMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeFeatureMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFeatureMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeFeatureMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeFlowDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeFlowDefinition',
    '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeFlowDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeFlowDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeFlowDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeFlowDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeFlowDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeFlowDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeHubMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHub',
    '/#X-Amz-Target=SageMaker.DescribeHub',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeHubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeHubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeHub'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHub']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeHubMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeHubContentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHubContent',
    '/#X-Amz-Target=SageMaker.DescribeHubContent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeHubContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeHubContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeHubContent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeHubContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHubContent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeHubContentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeHumanTaskUiMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
    '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeHumanTaskUiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeHumanTaskUiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeHumanTaskUi'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeHumanTaskUi<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHumanTaskUi']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeHumanTaskUiMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeHyperParameterTuningJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeHyperParameterTuningJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeHyperParameterTuningJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeHyperParameterTuningJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeImageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeImage',
    '/#X-Amz-Target=SageMaker.DescribeImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeImage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImage']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeImageVersionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeImageVersion',
    '/#X-Amz-Target=SageMaker.DescribeImageVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeImageVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeImageVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeImageVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeImageVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeImageVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeInferenceExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
    '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeInferenceExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeInferenceExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeInferenceExperiment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeInferenceExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeInferenceRecommendationsJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
    '/#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeInferenceRecommendationsJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeInferenceRecommendationsJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeInferenceRecommendationsJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeInferenceRecommendationsJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeLabelingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeLabelingJob',
    '/#X-Amz-Target=SageMaker.DescribeLabelingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeLabelingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeLabelingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeLabelingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeLabelingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLabelingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeLabelingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeLineageGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeLineageGroup',
    '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeLineageGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeLineageGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeLineageGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeLineageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeLineageGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeLineageGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModel',
    '/#X-Amz-Target=SageMaker.DescribeModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModel']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeModelMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelBiasJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelBiasJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelBiasJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelBiasJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeModelBiasJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelCardMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelCard',
    '/#X-Amz-Target=SageMaker.DescribeModelCard',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelCardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeModelCard'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCard']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeModelCardMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelCardExportJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
    '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelCardExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelCardExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeModelCardExportJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelCardExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelCardExportJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeModelCardExportJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelPackageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelPackage',
    '/#X-Amz-Target=SageMaker.DescribeModelPackage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeModelPackage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeModelPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelPackageGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
    '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelPackageGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelPackageGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeModelPackageGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelPackageGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelPackageGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeModelPackageGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeModelQualityJobDefinitionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
    '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeModelQualityJobDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeModelQualityJobDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeModelQualityJobDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeModelQualityJobDefinitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeMonitoringScheduleMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeMonitoringScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeMonitoringScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeMonitoringSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeMonitoringSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeMonitoringScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeNotebookInstanceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeNotebookInstance',
    '/#X-Amz-Target=SageMaker.DescribeNotebookInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeNotebookInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeNotebookInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeNotebookInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeNotebookInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribePipelineMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribePipeline',
    '/#X-Amz-Target=SageMaker.DescribePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipeline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribePipelineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribePipelineDefinitionForExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
    '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribePipelineDefinitionForExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribePipelineDefinitionForExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribePipelineDefinitionForExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDescribePipelineDefinitionForExecutionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribePipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribePipelineExecution',
    '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribePipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribePipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribePipelineExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribePipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribePipelineExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribePipelineExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeProcessingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeProcessingJob',
    '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeProcessingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeProcessingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeProcessingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeProcessingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeProcessingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeProcessingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeProjectMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeProject',
    '/#X-Amz-Target=SageMaker.DescribeProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeProject']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeProjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeSpaceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeSpace',
    '/#X-Amz-Target=SageMaker.DescribeSpace',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeSpaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeSpace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeSpace']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeSpaceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeStudioLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
    '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeStudioLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeStudioLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeStudioLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeStudioLifecycleConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeSubscribedWorkteamMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
    '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeSubscribedWorkteamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeSubscribedWorkteamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeSubscribedWorkteam<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeSubscribedWorkteamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeTrainingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTrainingJob',
    '/#X-Amz-Target=SageMaker.DescribeTrainingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeTrainingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeTrainingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTrainingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrainingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeTrainingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeTransformJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTransformJob',
    '/#X-Amz-Target=SageMaker.DescribeTransformJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeTransformJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeTransformJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTransformJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeTransformJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTransformJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeTransformJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeTrialMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTrial',
    '/#X-Amz-Target=SageMaker.DescribeTrial',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeTrialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTrial'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrial']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeTrialMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeTrialComponentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeTrialComponent',
    '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeTrialComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeTrialComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeTrialComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeTrialComponent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeTrialComponentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeUserProfileMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeUserProfile',
    '/#X-Amz-Target=SageMaker.DescribeUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeUserProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeUserProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeUserProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeWorkforceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeWorkforce',
    '/#X-Amz-Target=SageMaker.DescribeWorkforce',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeWorkforceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeWorkforceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeWorkforce'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeWorkforce']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeWorkforceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDescribeWorkteamMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DescribeWorkteam',
    '/#X-Amz-Target=SageMaker.DescribeWorkteam',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDescribeWorkteamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDescribeWorkteamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.DescribeWorkteam'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDescribeWorkteam<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DescribeWorkteam']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDescribeWorkteamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
    '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerDisassociateTrialComponentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.DisassociateTrialComponent',
    '/#X-Amz-Target=SageMaker.DisassociateTrialComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerDisassociateTrialComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerDisassociateTrialComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.DisassociateTrialComponent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerDisassociateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.DisassociateTrialComponent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerDisassociateTrialComponentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
    '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerGetDeviceFleetReportMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.GetDeviceFleetReport',
    '/#X-Amz-Target=SageMaker.GetDeviceFleetReport',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerGetDeviceFleetReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerGetDeviceFleetReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.GetDeviceFleetReport'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerGetDeviceFleetReport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetDeviceFleetReport']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerGetDeviceFleetReportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerGetLineageGroupPolicyMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
    '/#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerGetLineageGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerGetLineageGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.GetLineageGroupPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerGetLineageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetLineageGroupPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerGetLineageGroupPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerGetModelPackageGroupPolicyMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
    '/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerGetModelPackageGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerGetModelPackageGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerGetModelPackageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerGetModelPackageGroupPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
    '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerGetSearchSuggestionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.GetSearchSuggestions',
    '/#X-Amz-Target=SageMaker.GetSearchSuggestions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerGetSearchSuggestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerGetSearchSuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.GetSearchSuggestions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerGetSearchSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.GetSearchSuggestions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerGetSearchSuggestionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerImportHubContentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ImportHubContent',
    '/#X-Amz-Target=SageMaker.ImportHubContent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerImportHubContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerImportHubContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ImportHubContent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerImportHubContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ImportHubContent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerImportHubContentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListActionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListActions',
    '/#X-Amz-Target=SageMaker.ListActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListActions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListActions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListActionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListAlgorithmsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAlgorithms',
    '/#X-Amz-Target=SageMaker.ListAlgorithms',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListAlgorithmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListAlgorithmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListAlgorithms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAlgorithms']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListAlgorithmsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListAliasesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAliases',
    '/#X-Amz-Target=SageMaker.ListAliases',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListAliases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAliases']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListAliasesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListAppImageConfigsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAppImageConfigs',
    '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListAppImageConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListAppImageConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListAppImageConfigs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListAppImageConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAppImageConfigs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListAppImageConfigsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListAppsMutationKey() {
  return ['#X-Amz-Target=SageMaker.ListApps', '/#X-Amz-Target=SageMaker.ListApps', 'POST'] as const
}

export function getPostXAmzTargetSageMakerListAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListApps'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListApps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListApps']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListAppsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListArtifactsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListArtifacts',
    '/#X-Amz-Target=SageMaker.ListArtifacts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListArtifactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListArtifacts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListArtifacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListArtifacts']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListArtifactsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListAssociationsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAssociations',
    '/#X-Amz-Target=SageMaker.ListAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListAssociations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAssociations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListAssociationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListAutoMLJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListAutoMLJobs',
    '/#X-Amz-Target=SageMaker.ListAutoMLJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListAutoMLJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListAutoMLJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListAutoMLJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListAutoMLJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListAutoMLJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListAutoMLJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListCandidatesForAutoMLJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
    '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListCandidatesForAutoMLJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListCandidatesForAutoMLJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListCandidatesForAutoMLJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListCandidatesForAutoMLJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListCodeRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListCodeRepositories',
    '/#X-Amz-Target=SageMaker.ListCodeRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListCodeRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListCodeRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListCodeRepositories'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListCodeRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCodeRepositories']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListCodeRepositoriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListCompilationJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListCompilationJobs',
    '/#X-Amz-Target=SageMaker.ListCompilationJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListCompilationJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListCompilationJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListCompilationJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListCompilationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListCompilationJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListCompilationJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListContextsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListContexts',
    '/#X-Amz-Target=SageMaker.ListContexts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListContextsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListContextsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListContexts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListContexts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListContexts']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListContextsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListDataQualityJobDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListDataQualityJobDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListDataQualityJobDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListDataQualityJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListDataQualityJobDefinitionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListDeviceFleetsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDeviceFleets',
    '/#X-Amz-Target=SageMaker.ListDeviceFleets',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListDeviceFleetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListDeviceFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListDeviceFleets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListDeviceFleets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListDeviceFleets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListDeviceFleetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListDevicesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDevices',
    '/#X-Amz-Target=SageMaker.ListDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListDevices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDevices']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListDomainsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListDomains',
    '/#X-Amz-Target=SageMaker.ListDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListDomains'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListDomains']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListDomainsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListEdgeDeploymentPlansMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
    '/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListEdgeDeploymentPlansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListEdgeDeploymentPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListEdgeDeploymentPlans<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListEdgeDeploymentPlansMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListEdgePackagingJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
    '/#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListEdgePackagingJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListEdgePackagingJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListEdgePackagingJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListEdgePackagingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEdgePackagingJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListEdgePackagingJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListEndpointConfigsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEndpointConfigs',
    '/#X-Amz-Target=SageMaker.ListEndpointConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListEndpointConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListEndpointConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListEndpointConfigs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListEndpointConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListEndpointConfigs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListEndpointConfigsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListEndpointsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListEndpoints',
    '/#X-Amz-Target=SageMaker.ListEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListEndpoints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListEndpoints']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListEndpointsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListExperimentsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListExperiments',
    '/#X-Amz-Target=SageMaker.ListExperiments',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListExperimentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListExperiments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListExperiments']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListExperimentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListFeatureGroupsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListFeatureGroups',
    '/#X-Amz-Target=SageMaker.ListFeatureGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListFeatureGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListFeatureGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListFeatureGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListFeatureGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFeatureGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListFeatureGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListFlowDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListFlowDefinitions',
    '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListFlowDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListFlowDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListFlowDefinitions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListFlowDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListFlowDefinitions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListFlowDefinitionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListHubContentVersionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHubContentVersions',
    '/#X-Amz-Target=SageMaker.ListHubContentVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListHubContentVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListHubContentVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListHubContentVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListHubContentVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHubContentVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListHubContentVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListHubContentsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHubContents',
    '/#X-Amz-Target=SageMaker.ListHubContents',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListHubContentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListHubContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListHubContents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListHubContents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHubContents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListHubContentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListHubsMutationKey() {
  return ['#X-Amz-Target=SageMaker.ListHubs', '/#X-Amz-Target=SageMaker.ListHubs', 'POST'] as const
}

export function getPostXAmzTargetSageMakerListHubsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListHubsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListHubs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListHubs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHubs']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListHubsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListHumanTaskUisMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHumanTaskUis',
    '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListHumanTaskUisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListHumanTaskUisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListHumanTaskUis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListHumanTaskUis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHumanTaskUis']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListHumanTaskUisMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListHyperParameterTuningJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
    '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListHyperParameterTuningJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListHyperParameterTuningJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListHyperParameterTuningJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListHyperParameterTuningJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListImageVersionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListImageVersions',
    '/#X-Amz-Target=SageMaker.ListImageVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListImageVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListImageVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListImageVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListImageVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListImageVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListImageVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListImagesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListImages',
    '/#X-Amz-Target=SageMaker.ListImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListImagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListImages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListImages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListImages']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListImagesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListInferenceExperimentsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListInferenceExperiments',
    '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListInferenceExperimentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListInferenceExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListInferenceExperiments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListInferenceExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceExperiments']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListInferenceExperimentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListInferenceRecommendationsJobStepsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
    '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListInferenceRecommendationsJobStepsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListInferenceRecommendationsJobStepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListInferenceRecommendationsJobSteps<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListInferenceRecommendationsJobStepsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListInferenceRecommendationsJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
    '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListInferenceRecommendationsJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListInferenceRecommendationsJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListInferenceRecommendationsJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListInferenceRecommendationsJobsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListLabelingJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListLabelingJobs',
    '/#X-Amz-Target=SageMaker.ListLabelingJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListLabelingJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListLabelingJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListLabelingJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListLabelingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListLabelingJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListLabelingJobsForWorkteamMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
    '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListLabelingJobsForWorkteamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListLabelingJobsForWorkteamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListLabelingJobsForWorkteam<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListLabelingJobsForWorkteamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListLineageGroupsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListLineageGroups',
    '/#X-Amz-Target=SageMaker.ListLineageGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListLineageGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListLineageGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListLineageGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListLineageGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListLineageGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListLineageGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelBiasJobDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelBiasJobDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelBiasJobDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelBiasJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelBiasJobDefinitionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelCardExportJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelCardExportJobs',
    '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelCardExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelCardExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelCardExportJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelCardExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardExportJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelCardExportJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelCardVersionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelCardVersions',
    '/#X-Amz-Target=SageMaker.ListModelCardVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelCardVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelCardVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelCardVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelCardVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCardVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelCardVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelCardsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelCards',
    '/#X-Amz-Target=SageMaker.ListModelCards',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelCards'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelCards<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelCards']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelCardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelExplainabilityJobDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelExplainabilityJobDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelExplainabilityJobDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelExplainabilityJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListModelExplainabilityJobDefinitionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelMetadataMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelMetadata',
    '/#X-Amz-Target=SageMaker.ListModelMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelPackageGroupsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelPackageGroups',
    '/#X-Amz-Target=SageMaker.ListModelPackageGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelPackageGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelPackageGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelPackageGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelPackageGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackageGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelPackageGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelPackagesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelPackages',
    '/#X-Amz-Target=SageMaker.ListModelPackages',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelPackagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModelPackages'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelPackages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelPackages']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelPackagesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelQualityJobDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
    '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelQualityJobDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelQualityJobDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModelQualityJobDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListModelQualityJobDefinitionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListModelsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListModels',
    '/#X-Amz-Target=SageMaker.ListModels',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListModels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListModels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListModels']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListModelsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListMonitoringAlertHistoryMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
    '/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListMonitoringAlertHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListMonitoringAlertHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListMonitoringAlertHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListMonitoringAlertHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlertHistory']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListMonitoringAlertHistoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListMonitoringAlertsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListMonitoringAlertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListMonitoringAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListMonitoringAlerts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListMonitoringAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringAlerts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListMonitoringAlertsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListMonitoringExecutionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringExecutions',
    '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListMonitoringExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListMonitoringExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListMonitoringExecutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListMonitoringExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListMonitoringExecutionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListMonitoringSchedulesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListMonitoringSchedules',
    '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListMonitoringSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListMonitoringSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListMonitoringSchedules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListMonitoringSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListMonitoringSchedules']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListMonitoringSchedulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
    '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListNotebookInstancesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListNotebookInstances',
    '/#X-Amz-Target=SageMaker.ListNotebookInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListNotebookInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListNotebookInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListNotebookInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListNotebookInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListNotebookInstances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListNotebookInstancesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListPipelineExecutionStepsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
    '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListPipelineExecutionStepsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListPipelineExecutionStepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListPipelineExecutionSteps'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListPipelineExecutionSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutionSteps']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListPipelineExecutionStepsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListPipelineExecutionsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelineExecutions',
    '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListPipelineExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListPipelineExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListPipelineExecutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListPipelineExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListPipelineExecutionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListPipelineParametersForExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListPipelineParametersForExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListPipelineParametersForExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListPipelineParametersForExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListPipelineParametersForExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListPipelineParametersForExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListPipelineParametersForExecutionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListPipelinesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListPipelines',
    '/#X-Amz-Target=SageMaker.ListPipelines',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListPipelinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListPipelines'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListPipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListPipelines']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListPipelinesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListProcessingJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListProcessingJobs',
    '/#X-Amz-Target=SageMaker.ListProcessingJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListProcessingJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListProcessingJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListProcessingJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListProcessingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListProcessingJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListProcessingJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListProjectsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListProjects',
    '/#X-Amz-Target=SageMaker.ListProjects',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListProjects'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListProjects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListProjects']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListProjectsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListSpacesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListSpaces',
    '/#X-Amz-Target=SageMaker.ListSpaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListSpacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListSpacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListSpaces'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListSpaces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListSpaces']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListSpacesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListStageDevicesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListStageDevices',
    '/#X-Amz-Target=SageMaker.ListStageDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListStageDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListStageDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListStageDevices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListStageDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListStageDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListStageDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListStudioLifecycleConfigsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
    '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListStudioLifecycleConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListStudioLifecycleConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListStudioLifecycleConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListStudioLifecycleConfigsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListSubscribedWorkteamsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
    '/#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListSubscribedWorkteamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListSubscribedWorkteamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListSubscribedWorkteams'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListSubscribedWorkteams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListSubscribedWorkteams']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListSubscribedWorkteamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListTagsMutationKey() {
  return ['#X-Amz-Target=SageMaker.ListTags', '/#X-Amz-Target=SageMaker.ListTags', 'POST'] as const
}

export function getPostXAmzTargetSageMakerListTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTags']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListTagsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListTrainingJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrainingJobs',
    '/#X-Amz-Target=SageMaker.ListTrainingJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListTrainingJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListTrainingJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListTrainingJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListTrainingJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListTrainingJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListTransformJobsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTransformJobs',
    '/#X-Amz-Target=SageMaker.ListTransformJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListTransformJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListTransformJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListTransformJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListTransformJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTransformJobs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListTransformJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListTrialComponentsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrialComponents',
    '/#X-Amz-Target=SageMaker.ListTrialComponents',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListTrialComponentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListTrialComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListTrialComponents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListTrialComponents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListTrialComponents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListTrialComponentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListTrialsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListTrials',
    '/#X-Amz-Target=SageMaker.ListTrials',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListTrialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListTrialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListTrials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListTrials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListTrials']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListTrialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListUserProfilesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListUserProfiles',
    '/#X-Amz-Target=SageMaker.ListUserProfiles',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListUserProfiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListUserProfiles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListUserProfilesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListWorkforcesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListWorkforces',
    '/#X-Amz-Target=SageMaker.ListWorkforces',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListWorkforcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListWorkforcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListWorkforces'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListWorkforces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.ListWorkforces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListWorkforcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerListWorkteamsMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.ListWorkteams',
    '/#X-Amz-Target=SageMaker.ListWorkteams',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerListWorkteamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerListWorkteamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.ListWorkteams'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerListWorkteams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.ListWorkteams']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerListWorkteamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerPutModelPackageGroupPolicyMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
    '/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerPutModelPackageGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerPutModelPackageGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerPutModelPackageGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerPutModelPackageGroupPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerQueryLineageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.QueryLineage',
    '/#X-Amz-Target=SageMaker.QueryLineage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerQueryLineageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerQueryLineageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.QueryLineage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerQueryLineage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.QueryLineage']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerQueryLineageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerRegisterDevicesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.RegisterDevices',
    '/#X-Amz-Target=SageMaker.RegisterDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerRegisterDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerRegisterDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.RegisterDevices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerRegisterDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RegisterDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerRegisterDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerRenderUiTemplateMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.RenderUiTemplate',
    '/#X-Amz-Target=SageMaker.RenderUiTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerRenderUiTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerRenderUiTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.RenderUiTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerRenderUiTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RenderUiTemplate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerRenderUiTemplateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerRetryPipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.RetryPipelineExecution',
    '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerRetryPipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerRetryPipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.RetryPipelineExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerRetryPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.RetryPipelineExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerRetryPipelineExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerSearchMutationKey() {
  return ['#X-Amz-Target=SageMaker.Search', '/#X-Amz-Target=SageMaker.Search', 'POST'] as const
}

export function getPostXAmzTargetSageMakerSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.Search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.Search']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerSendPipelineExecutionStepFailureMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
    '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerSendPipelineExecutionStepFailureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerSendPipelineExecutionStepFailureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerSendPipelineExecutionStepFailure<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerSendPipelineExecutionStepFailureMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerSendPipelineExecutionStepSuccessMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
    '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerSendPipelineExecutionStepSuccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerSendPipelineExecutionStepSuccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerSendPipelineExecutionStepSuccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerSendPipelineExecutionStepSuccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStartEdgeDeploymentStageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStartEdgeDeploymentStageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStartEdgeDeploymentStageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStartEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartEdgeDeploymentStage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStartEdgeDeploymentStageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStartInferenceExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StartInferenceExperiment',
    '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStartInferenceExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStartInferenceExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StartInferenceExperiment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStartInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartInferenceExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStartInferenceExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStartMonitoringScheduleMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StartMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.StartMonitoringSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStartMonitoringScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStartMonitoringScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StartMonitoringSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStartMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartMonitoringSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStartMonitoringScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStartNotebookInstanceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StartNotebookInstance',
    '/#X-Amz-Target=SageMaker.StartNotebookInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStartNotebookInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStartNotebookInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StartNotebookInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStartNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartNotebookInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStartNotebookInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStartPipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StartPipelineExecution',
    '/#X-Amz-Target=SageMaker.StartPipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStartPipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStartPipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StartPipelineExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStartPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StartPipelineExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStartPipelineExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopAutoMLJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopAutoMLJob',
    '/#X-Amz-Target=SageMaker.StopAutoMLJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopAutoMLJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopAutoMLJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopAutoMLJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopAutoMLJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopAutoMLJob']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopAutoMLJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopCompilationJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopCompilationJob',
    '/#X-Amz-Target=SageMaker.StopCompilationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopCompilationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopCompilationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopCompilationJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopCompilationJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopCompilationJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopCompilationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopEdgeDeploymentStageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
    '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopEdgeDeploymentStageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopEdgeDeploymentStageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopEdgeDeploymentStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgeDeploymentStage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopEdgeDeploymentStageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopEdgePackagingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopEdgePackagingJob',
    '/#X-Amz-Target=SageMaker.StopEdgePackagingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopEdgePackagingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopEdgePackagingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopEdgePackagingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopEdgePackagingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopEdgePackagingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopEdgePackagingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopHyperParameterTuningJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
    '/#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopHyperParameterTuningJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopHyperParameterTuningJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.StopHyperParameterTuningJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopHyperParameterTuningJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopHyperParameterTuningJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopHyperParameterTuningJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopInferenceExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopInferenceExperiment',
    '/#X-Amz-Target=SageMaker.StopInferenceExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopInferenceExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopInferenceExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopInferenceExperiment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopInferenceExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopInferenceRecommendationsJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
    '/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopInferenceRecommendationsJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopInferenceRecommendationsJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopInferenceRecommendationsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerStopInferenceRecommendationsJobMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopLabelingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopLabelingJob',
    '/#X-Amz-Target=SageMaker.StopLabelingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopLabelingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopLabelingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopLabelingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopLabelingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopLabelingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopLabelingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopMonitoringScheduleMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopMonitoringScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopMonitoringScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopMonitoringSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopMonitoringSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopMonitoringScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopNotebookInstanceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopNotebookInstance',
    '/#X-Amz-Target=SageMaker.StopNotebookInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopNotebookInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopNotebookInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopNotebookInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopNotebookInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopNotebookInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopPipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopPipelineExecution',
    '/#X-Amz-Target=SageMaker.StopPipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopPipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopPipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopPipelineExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopPipelineExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopPipelineExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopProcessingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopProcessingJob',
    '/#X-Amz-Target=SageMaker.StopProcessingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopProcessingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopProcessingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopProcessingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopProcessingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopProcessingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopProcessingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopTrainingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopTrainingJob',
    '/#X-Amz-Target=SageMaker.StopTrainingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopTrainingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopTrainingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopTrainingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopTrainingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopTrainingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerStopTransformJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.StopTransformJob',
    '/#X-Amz-Target=SageMaker.StopTransformJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerStopTransformJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerStopTransformJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.StopTransformJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerStopTransformJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.StopTransformJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerStopTransformJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateActionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateAction',
    '/#X-Amz-Target=SageMaker.UpdateAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAction']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateActionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateAppImageConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateAppImageConfig',
    '/#X-Amz-Target=SageMaker.UpdateAppImageConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateAppImageConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateAppImageConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateAppImageConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateAppImageConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateAppImageConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateAppImageConfigMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateArtifactMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateArtifact',
    '/#X-Amz-Target=SageMaker.UpdateArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateArtifactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateArtifact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateArtifact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateArtifactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateCodeRepositoryMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateCodeRepository',
    '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateCodeRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateCodeRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateCodeRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateCodeRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateCodeRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateCodeRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateContextMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateContext',
    '/#X-Amz-Target=SageMaker.UpdateContext',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateContextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateContext'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateContext<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateContext']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateContextMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateDeviceFleetMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateDeviceFleet',
    '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateDeviceFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateDeviceFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateDeviceFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateDeviceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateDeviceFleet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateDeviceFleetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateDevicesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateDevices',
    '/#X-Amz-Target=SageMaker.UpdateDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateDevices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDevices']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateDomainMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateDomain',
    '/#X-Amz-Target=SageMaker.UpdateDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateDomain']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateEndpointMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateEndpoint',
    '/#X-Amz-Target=SageMaker.UpdateEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
    '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateExperiment',
    '/#X-Amz-Target=SageMaker.UpdateExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateExperiment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateFeatureGroupMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateFeatureGroup',
    '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateFeatureGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateFeatureGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateFeatureGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateFeatureGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateFeatureGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateFeatureMetadataMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
    '/#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateFeatureMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateFeatureMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateFeatureMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateFeatureMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateFeatureMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateFeatureMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateHubMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateHub',
    '/#X-Amz-Target=SageMaker.UpdateHub',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateHubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateHubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateHub'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateHub<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateHub']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateHubMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateImageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateImage',
    '/#X-Amz-Target=SageMaker.UpdateImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateImage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImage']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateImageVersionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateImageVersion',
    '/#X-Amz-Target=SageMaker.UpdateImageVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateImageVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateImageVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateImageVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateImageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateImageVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateImageVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateInferenceExperimentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
    '/#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateInferenceExperimentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateInferenceExperimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.UpdateInferenceExperiment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateInferenceExperiment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateInferenceExperiment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateInferenceExperimentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateModelCardMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateModelCard',
    '/#X-Amz-Target=SageMaker.UpdateModelCard',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateModelCardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateModelCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateModelCard'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateModelCard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateModelCard']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateModelCardMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateModelPackageMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateModelPackage',
    '/#X-Amz-Target=SageMaker.UpdateModelPackage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateModelPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateModelPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateModelPackage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateModelPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateModelPackage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateModelPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateMonitoringAlertMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
    '/#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateMonitoringAlertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateMonitoringAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateMonitoringAlert'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateMonitoringAlert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringAlert']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateMonitoringAlertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateMonitoringScheduleMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
    '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateMonitoringScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateMonitoringScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateMonitoringSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateMonitoringSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateMonitoringScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateNotebookInstanceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateNotebookInstance',
    '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateNotebookInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateNotebookInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateNotebookInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateNotebookInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateNotebookInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
    '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdatePipelineMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdatePipeline',
    '/#X-Amz-Target=SageMaker.UpdatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdatePipelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdatePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdatePipeline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdatePipeline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdatePipelineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdatePipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdatePipelineExecution',
    '/#X-Amz-Target=SageMaker.UpdatePipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdatePipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdatePipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdatePipelineExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdatePipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdatePipelineExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdatePipelineExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateProjectMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateProject',
    '/#X-Amz-Target=SageMaker.UpdateProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateProject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateProject']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateProjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateSpaceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateSpace',
    '/#X-Amz-Target=SageMaker.UpdateSpace',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateSpaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateSpace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateSpace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateSpace']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateSpaceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateTrainingJobMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateTrainingJob',
    '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateTrainingJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateTrainingJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateTrainingJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateTrainingJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrainingJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateTrainingJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateTrialMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateTrial',
    '/#X-Amz-Target=SageMaker.UpdateTrial',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateTrialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateTrial'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateTrial<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrial']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateTrialMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateTrialComponentMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateTrialComponent',
    '/#X-Amz-Target=SageMaker.UpdateTrialComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateTrialComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateTrialComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateTrialComponent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateTrialComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateTrialComponent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateTrialComponentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateUserProfileMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateUserProfile',
    '/#X-Amz-Target=SageMaker.UpdateUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateUserProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateUserProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateUserProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateWorkforceMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateWorkforce',
    '/#X-Amz-Target=SageMaker.UpdateWorkforce',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateWorkforceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateWorkforceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateWorkforce'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateWorkforce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateWorkforce']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateWorkforceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetSageMakerUpdateWorkteamMutationKey() {
  return [
    '#X-Amz-Target=SageMaker.UpdateWorkteam',
    '/#X-Amz-Target=SageMaker.UpdateWorkteam',
    'POST',
  ] as const
}

export function getPostXAmzTargetSageMakerUpdateWorkteamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSageMakerUpdateWorkteamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SageMaker.UpdateWorkteam'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSageMakerUpdateWorkteam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SageMaker.UpdateWorkteam']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetSageMakerUpdateWorkteamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
