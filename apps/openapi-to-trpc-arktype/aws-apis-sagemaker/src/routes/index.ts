import { initTRPC } from '@trpc/server'
import { XAmzTargetSageMakerAddAssociationRouter } from './x-amz-target-sage-maker-add-association'
import { XAmzTargetSageMakerAddTagsRouter } from './x-amz-target-sage-maker-add-tags'
import { XAmzTargetSageMakerAssociateTrialComponentRouter } from './x-amz-target-sage-maker-associate-trial-component'
import { XAmzTargetSageMakerBatchDescribeModelPackageRouter } from './x-amz-target-sage-maker-batch-describe-model-package'
import { XAmzTargetSageMakerCreateActionRouter } from './x-amz-target-sage-maker-create-action'
import { XAmzTargetSageMakerCreateAlgorithmRouter } from './x-amz-target-sage-maker-create-algorithm'
import { XAmzTargetSageMakerCreateAppRouter } from './x-amz-target-sage-maker-create-app'
import { XAmzTargetSageMakerCreateAppImageConfigRouter } from './x-amz-target-sage-maker-create-app-image-config'
import { XAmzTargetSageMakerCreateArtifactRouter } from './x-amz-target-sage-maker-create-artifact'
import { XAmzTargetSageMakerCreateAutoMLJobRouter } from './x-amz-target-sage-maker-create-auto-ml-job'
import { XAmzTargetSageMakerCreateAutoMLJobV2Router } from './x-amz-target-sage-maker-create-auto-ml-job-v2'
import { XAmzTargetSageMakerCreateCodeRepositoryRouter } from './x-amz-target-sage-maker-create-code-repository'
import { XAmzTargetSageMakerCreateCompilationJobRouter } from './x-amz-target-sage-maker-create-compilation-job'
import { XAmzTargetSageMakerCreateContextRouter } from './x-amz-target-sage-maker-create-context'
import { XAmzTargetSageMakerCreateDataQualityJobDefinitionRouter } from './x-amz-target-sage-maker-create-data-quality-job-definition'
import { XAmzTargetSageMakerCreateDeviceFleetRouter } from './x-amz-target-sage-maker-create-device-fleet'
import { XAmzTargetSageMakerCreateDomainRouter } from './x-amz-target-sage-maker-create-domain'
import { XAmzTargetSageMakerCreateEdgeDeploymentPlanRouter } from './x-amz-target-sage-maker-create-edge-deployment-plan'
import { XAmzTargetSageMakerCreateEdgeDeploymentStageRouter } from './x-amz-target-sage-maker-create-edge-deployment-stage'
import { XAmzTargetSageMakerCreateEdgePackagingJobRouter } from './x-amz-target-sage-maker-create-edge-packaging-job'
import { XAmzTargetSageMakerCreateEndpointRouter } from './x-amz-target-sage-maker-create-endpoint'
import { XAmzTargetSageMakerCreateEndpointConfigRouter } from './x-amz-target-sage-maker-create-endpoint-config'
import { XAmzTargetSageMakerCreateExperimentRouter } from './x-amz-target-sage-maker-create-experiment'
import { XAmzTargetSageMakerCreateFeatureGroupRouter } from './x-amz-target-sage-maker-create-feature-group'
import { XAmzTargetSageMakerCreateFlowDefinitionRouter } from './x-amz-target-sage-maker-create-flow-definition'
import { XAmzTargetSageMakerCreateHubRouter } from './x-amz-target-sage-maker-create-hub'
import { XAmzTargetSageMakerCreateHumanTaskUiRouter } from './x-amz-target-sage-maker-create-human-task-ui'
import { XAmzTargetSageMakerCreateHyperParameterTuningJobRouter } from './x-amz-target-sage-maker-create-hyper-parameter-tuning-job'
import { XAmzTargetSageMakerCreateImageRouter } from './x-amz-target-sage-maker-create-image'
import { XAmzTargetSageMakerCreateImageVersionRouter } from './x-amz-target-sage-maker-create-image-version'
import { XAmzTargetSageMakerCreateInferenceExperimentRouter } from './x-amz-target-sage-maker-create-inference-experiment'
import { XAmzTargetSageMakerCreateInferenceRecommendationsJobRouter } from './x-amz-target-sage-maker-create-inference-recommendations-job'
import { XAmzTargetSageMakerCreateLabelingJobRouter } from './x-amz-target-sage-maker-create-labeling-job'
import { XAmzTargetSageMakerCreateModelRouter } from './x-amz-target-sage-maker-create-model'
import { XAmzTargetSageMakerCreateModelBiasJobDefinitionRouter } from './x-amz-target-sage-maker-create-model-bias-job-definition'
import { XAmzTargetSageMakerCreateModelCardRouter } from './x-amz-target-sage-maker-create-model-card'
import { XAmzTargetSageMakerCreateModelCardExportJobRouter } from './x-amz-target-sage-maker-create-model-card-export-job'
import { XAmzTargetSageMakerCreateModelExplainabilityJobDefinitionRouter } from './x-amz-target-sage-maker-create-model-explainability-job-definition'
import { XAmzTargetSageMakerCreateModelPackageRouter } from './x-amz-target-sage-maker-create-model-package'
import { XAmzTargetSageMakerCreateModelPackageGroupRouter } from './x-amz-target-sage-maker-create-model-package-group'
import { XAmzTargetSageMakerCreateModelQualityJobDefinitionRouter } from './x-amz-target-sage-maker-create-model-quality-job-definition'
import { XAmzTargetSageMakerCreateMonitoringScheduleRouter } from './x-amz-target-sage-maker-create-monitoring-schedule'
import { XAmzTargetSageMakerCreateNotebookInstanceRouter } from './x-amz-target-sage-maker-create-notebook-instance'
import { XAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigRouter } from './x-amz-target-sage-maker-create-notebook-instance-lifecycle-config'
import { XAmzTargetSageMakerCreatePipelineRouter } from './x-amz-target-sage-maker-create-pipeline'
import { XAmzTargetSageMakerCreatePresignedDomainUrlRouter } from './x-amz-target-sage-maker-create-presigned-domain-url'
import { XAmzTargetSageMakerCreatePresignedNotebookInstanceUrlRouter } from './x-amz-target-sage-maker-create-presigned-notebook-instance-url'
import { XAmzTargetSageMakerCreateProcessingJobRouter } from './x-amz-target-sage-maker-create-processing-job'
import { XAmzTargetSageMakerCreateProjectRouter } from './x-amz-target-sage-maker-create-project'
import { XAmzTargetSageMakerCreateSpaceRouter } from './x-amz-target-sage-maker-create-space'
import { XAmzTargetSageMakerCreateStudioLifecycleConfigRouter } from './x-amz-target-sage-maker-create-studio-lifecycle-config'
import { XAmzTargetSageMakerCreateTrainingJobRouter } from './x-amz-target-sage-maker-create-training-job'
import { XAmzTargetSageMakerCreateTransformJobRouter } from './x-amz-target-sage-maker-create-transform-job'
import { XAmzTargetSageMakerCreateTrialRouter } from './x-amz-target-sage-maker-create-trial'
import { XAmzTargetSageMakerCreateTrialComponentRouter } from './x-amz-target-sage-maker-create-trial-component'
import { XAmzTargetSageMakerCreateUserProfileRouter } from './x-amz-target-sage-maker-create-user-profile'
import { XAmzTargetSageMakerCreateWorkforceRouter } from './x-amz-target-sage-maker-create-workforce'
import { XAmzTargetSageMakerCreateWorkteamRouter } from './x-amz-target-sage-maker-create-workteam'
import { XAmzTargetSageMakerDeleteActionRouter } from './x-amz-target-sage-maker-delete-action'
import { XAmzTargetSageMakerDeleteAlgorithmRouter } from './x-amz-target-sage-maker-delete-algorithm'
import { XAmzTargetSageMakerDeleteAppRouter } from './x-amz-target-sage-maker-delete-app'
import { XAmzTargetSageMakerDeleteAppImageConfigRouter } from './x-amz-target-sage-maker-delete-app-image-config'
import { XAmzTargetSageMakerDeleteArtifactRouter } from './x-amz-target-sage-maker-delete-artifact'
import { XAmzTargetSageMakerDeleteAssociationRouter } from './x-amz-target-sage-maker-delete-association'
import { XAmzTargetSageMakerDeleteCodeRepositoryRouter } from './x-amz-target-sage-maker-delete-code-repository'
import { XAmzTargetSageMakerDeleteContextRouter } from './x-amz-target-sage-maker-delete-context'
import { XAmzTargetSageMakerDeleteDataQualityJobDefinitionRouter } from './x-amz-target-sage-maker-delete-data-quality-job-definition'
import { XAmzTargetSageMakerDeleteDeviceFleetRouter } from './x-amz-target-sage-maker-delete-device-fleet'
import { XAmzTargetSageMakerDeleteDomainRouter } from './x-amz-target-sage-maker-delete-domain'
import { XAmzTargetSageMakerDeleteEdgeDeploymentPlanRouter } from './x-amz-target-sage-maker-delete-edge-deployment-plan'
import { XAmzTargetSageMakerDeleteEdgeDeploymentStageRouter } from './x-amz-target-sage-maker-delete-edge-deployment-stage'
import { XAmzTargetSageMakerDeleteEndpointRouter } from './x-amz-target-sage-maker-delete-endpoint'
import { XAmzTargetSageMakerDeleteEndpointConfigRouter } from './x-amz-target-sage-maker-delete-endpoint-config'
import { XAmzTargetSageMakerDeleteExperimentRouter } from './x-amz-target-sage-maker-delete-experiment'
import { XAmzTargetSageMakerDeleteFeatureGroupRouter } from './x-amz-target-sage-maker-delete-feature-group'
import { XAmzTargetSageMakerDeleteFlowDefinitionRouter } from './x-amz-target-sage-maker-delete-flow-definition'
import { XAmzTargetSageMakerDeleteHubRouter } from './x-amz-target-sage-maker-delete-hub'
import { XAmzTargetSageMakerDeleteHubContentRouter } from './x-amz-target-sage-maker-delete-hub-content'
import { XAmzTargetSageMakerDeleteHumanTaskUiRouter } from './x-amz-target-sage-maker-delete-human-task-ui'
import { XAmzTargetSageMakerDeleteImageRouter } from './x-amz-target-sage-maker-delete-image'
import { XAmzTargetSageMakerDeleteImageVersionRouter } from './x-amz-target-sage-maker-delete-image-version'
import { XAmzTargetSageMakerDeleteInferenceExperimentRouter } from './x-amz-target-sage-maker-delete-inference-experiment'
import { XAmzTargetSageMakerDeleteModelRouter } from './x-amz-target-sage-maker-delete-model'
import { XAmzTargetSageMakerDeleteModelBiasJobDefinitionRouter } from './x-amz-target-sage-maker-delete-model-bias-job-definition'
import { XAmzTargetSageMakerDeleteModelCardRouter } from './x-amz-target-sage-maker-delete-model-card'
import { XAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionRouter } from './x-amz-target-sage-maker-delete-model-explainability-job-definition'
import { XAmzTargetSageMakerDeleteModelPackageRouter } from './x-amz-target-sage-maker-delete-model-package'
import { XAmzTargetSageMakerDeleteModelPackageGroupRouter } from './x-amz-target-sage-maker-delete-model-package-group'
import { XAmzTargetSageMakerDeleteModelPackageGroupPolicyRouter } from './x-amz-target-sage-maker-delete-model-package-group-policy'
import { XAmzTargetSageMakerDeleteModelQualityJobDefinitionRouter } from './x-amz-target-sage-maker-delete-model-quality-job-definition'
import { XAmzTargetSageMakerDeleteMonitoringScheduleRouter } from './x-amz-target-sage-maker-delete-monitoring-schedule'
import { XAmzTargetSageMakerDeleteNotebookInstanceRouter } from './x-amz-target-sage-maker-delete-notebook-instance'
import { XAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigRouter } from './x-amz-target-sage-maker-delete-notebook-instance-lifecycle-config'
import { XAmzTargetSageMakerDeletePipelineRouter } from './x-amz-target-sage-maker-delete-pipeline'
import { XAmzTargetSageMakerDeleteProjectRouter } from './x-amz-target-sage-maker-delete-project'
import { XAmzTargetSageMakerDeleteSpaceRouter } from './x-amz-target-sage-maker-delete-space'
import { XAmzTargetSageMakerDeleteStudioLifecycleConfigRouter } from './x-amz-target-sage-maker-delete-studio-lifecycle-config'
import { XAmzTargetSageMakerDeleteTagsRouter } from './x-amz-target-sage-maker-delete-tags'
import { XAmzTargetSageMakerDeleteTrialRouter } from './x-amz-target-sage-maker-delete-trial'
import { XAmzTargetSageMakerDeleteTrialComponentRouter } from './x-amz-target-sage-maker-delete-trial-component'
import { XAmzTargetSageMakerDeleteUserProfileRouter } from './x-amz-target-sage-maker-delete-user-profile'
import { XAmzTargetSageMakerDeleteWorkforceRouter } from './x-amz-target-sage-maker-delete-workforce'
import { XAmzTargetSageMakerDeleteWorkteamRouter } from './x-amz-target-sage-maker-delete-workteam'
import { XAmzTargetSageMakerDeregisterDevicesRouter } from './x-amz-target-sage-maker-deregister-devices'
import { XAmzTargetSageMakerDescribeActionRouter } from './x-amz-target-sage-maker-describe-action'
import { XAmzTargetSageMakerDescribeAlgorithmRouter } from './x-amz-target-sage-maker-describe-algorithm'
import { XAmzTargetSageMakerDescribeAppRouter } from './x-amz-target-sage-maker-describe-app'
import { XAmzTargetSageMakerDescribeAppImageConfigRouter } from './x-amz-target-sage-maker-describe-app-image-config'
import { XAmzTargetSageMakerDescribeArtifactRouter } from './x-amz-target-sage-maker-describe-artifact'
import { XAmzTargetSageMakerDescribeAutoMLJobRouter } from './x-amz-target-sage-maker-describe-auto-ml-job'
import { XAmzTargetSageMakerDescribeAutoMLJobV2Router } from './x-amz-target-sage-maker-describe-auto-ml-job-v2'
import { XAmzTargetSageMakerDescribeCodeRepositoryRouter } from './x-amz-target-sage-maker-describe-code-repository'
import { XAmzTargetSageMakerDescribeCompilationJobRouter } from './x-amz-target-sage-maker-describe-compilation-job'
import { XAmzTargetSageMakerDescribeContextRouter } from './x-amz-target-sage-maker-describe-context'
import { XAmzTargetSageMakerDescribeDataQualityJobDefinitionRouter } from './x-amz-target-sage-maker-describe-data-quality-job-definition'
import { XAmzTargetSageMakerDescribeDeviceRouter } from './x-amz-target-sage-maker-describe-device'
import { XAmzTargetSageMakerDescribeDeviceFleetRouter } from './x-amz-target-sage-maker-describe-device-fleet'
import { XAmzTargetSageMakerDescribeDomainRouter } from './x-amz-target-sage-maker-describe-domain'
import { XAmzTargetSageMakerDescribeEdgeDeploymentPlanRouter } from './x-amz-target-sage-maker-describe-edge-deployment-plan'
import { XAmzTargetSageMakerDescribeEdgePackagingJobRouter } from './x-amz-target-sage-maker-describe-edge-packaging-job'
import { XAmzTargetSageMakerDescribeEndpointRouter } from './x-amz-target-sage-maker-describe-endpoint'
import { XAmzTargetSageMakerDescribeEndpointConfigRouter } from './x-amz-target-sage-maker-describe-endpoint-config'
import { XAmzTargetSageMakerDescribeExperimentRouter } from './x-amz-target-sage-maker-describe-experiment'
import { XAmzTargetSageMakerDescribeFeatureGroupRouter } from './x-amz-target-sage-maker-describe-feature-group'
import { XAmzTargetSageMakerDescribeFeatureMetadataRouter } from './x-amz-target-sage-maker-describe-feature-metadata'
import { XAmzTargetSageMakerDescribeFlowDefinitionRouter } from './x-amz-target-sage-maker-describe-flow-definition'
import { XAmzTargetSageMakerDescribeHubRouter } from './x-amz-target-sage-maker-describe-hub'
import { XAmzTargetSageMakerDescribeHubContentRouter } from './x-amz-target-sage-maker-describe-hub-content'
import { XAmzTargetSageMakerDescribeHumanTaskUiRouter } from './x-amz-target-sage-maker-describe-human-task-ui'
import { XAmzTargetSageMakerDescribeHyperParameterTuningJobRouter } from './x-amz-target-sage-maker-describe-hyper-parameter-tuning-job'
import { XAmzTargetSageMakerDescribeImageRouter } from './x-amz-target-sage-maker-describe-image'
import { XAmzTargetSageMakerDescribeImageVersionRouter } from './x-amz-target-sage-maker-describe-image-version'
import { XAmzTargetSageMakerDescribeInferenceExperimentRouter } from './x-amz-target-sage-maker-describe-inference-experiment'
import { XAmzTargetSageMakerDescribeInferenceRecommendationsJobRouter } from './x-amz-target-sage-maker-describe-inference-recommendations-job'
import { XAmzTargetSageMakerDescribeLabelingJobRouter } from './x-amz-target-sage-maker-describe-labeling-job'
import { XAmzTargetSageMakerDescribeLineageGroupRouter } from './x-amz-target-sage-maker-describe-lineage-group'
import { XAmzTargetSageMakerDescribeModelRouter } from './x-amz-target-sage-maker-describe-model'
import { XAmzTargetSageMakerDescribeModelBiasJobDefinitionRouter } from './x-amz-target-sage-maker-describe-model-bias-job-definition'
import { XAmzTargetSageMakerDescribeModelCardRouter } from './x-amz-target-sage-maker-describe-model-card'
import { XAmzTargetSageMakerDescribeModelCardExportJobRouter } from './x-amz-target-sage-maker-describe-model-card-export-job'
import { XAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionRouter } from './x-amz-target-sage-maker-describe-model-explainability-job-definition'
import { XAmzTargetSageMakerDescribeModelPackageRouter } from './x-amz-target-sage-maker-describe-model-package'
import { XAmzTargetSageMakerDescribeModelPackageGroupRouter } from './x-amz-target-sage-maker-describe-model-package-group'
import { XAmzTargetSageMakerDescribeModelQualityJobDefinitionRouter } from './x-amz-target-sage-maker-describe-model-quality-job-definition'
import { XAmzTargetSageMakerDescribeMonitoringScheduleRouter } from './x-amz-target-sage-maker-describe-monitoring-schedule'
import { XAmzTargetSageMakerDescribeNotebookInstanceRouter } from './x-amz-target-sage-maker-describe-notebook-instance'
import { XAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigRouter } from './x-amz-target-sage-maker-describe-notebook-instance-lifecycle-config'
import { XAmzTargetSageMakerDescribePipelineRouter } from './x-amz-target-sage-maker-describe-pipeline'
import { XAmzTargetSageMakerDescribePipelineDefinitionForExecutionRouter } from './x-amz-target-sage-maker-describe-pipeline-definition-for-execution'
import { XAmzTargetSageMakerDescribePipelineExecutionRouter } from './x-amz-target-sage-maker-describe-pipeline-execution'
import { XAmzTargetSageMakerDescribeProcessingJobRouter } from './x-amz-target-sage-maker-describe-processing-job'
import { XAmzTargetSageMakerDescribeProjectRouter } from './x-amz-target-sage-maker-describe-project'
import { XAmzTargetSageMakerDescribeSpaceRouter } from './x-amz-target-sage-maker-describe-space'
import { XAmzTargetSageMakerDescribeStudioLifecycleConfigRouter } from './x-amz-target-sage-maker-describe-studio-lifecycle-config'
import { XAmzTargetSageMakerDescribeSubscribedWorkteamRouter } from './x-amz-target-sage-maker-describe-subscribed-workteam'
import { XAmzTargetSageMakerDescribeTrainingJobRouter } from './x-amz-target-sage-maker-describe-training-job'
import { XAmzTargetSageMakerDescribeTransformJobRouter } from './x-amz-target-sage-maker-describe-transform-job'
import { XAmzTargetSageMakerDescribeTrialRouter } from './x-amz-target-sage-maker-describe-trial'
import { XAmzTargetSageMakerDescribeTrialComponentRouter } from './x-amz-target-sage-maker-describe-trial-component'
import { XAmzTargetSageMakerDescribeUserProfileRouter } from './x-amz-target-sage-maker-describe-user-profile'
import { XAmzTargetSageMakerDescribeWorkforceRouter } from './x-amz-target-sage-maker-describe-workforce'
import { XAmzTargetSageMakerDescribeWorkteamRouter } from './x-amz-target-sage-maker-describe-workteam'
import { XAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioRouter } from './x-amz-target-sage-maker-disable-sagemaker-servicecatalog-portfolio'
import { XAmzTargetSageMakerDisassociateTrialComponentRouter } from './x-amz-target-sage-maker-disassociate-trial-component'
import { XAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioRouter } from './x-amz-target-sage-maker-enable-sagemaker-servicecatalog-portfolio'
import { XAmzTargetSageMakerGetDeviceFleetReportRouter } from './x-amz-target-sage-maker-get-device-fleet-report'
import { XAmzTargetSageMakerGetLineageGroupPolicyRouter } from './x-amz-target-sage-maker-get-lineage-group-policy'
import { XAmzTargetSageMakerGetModelPackageGroupPolicyRouter } from './x-amz-target-sage-maker-get-model-package-group-policy'
import { XAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusRouter } from './x-amz-target-sage-maker-get-sagemaker-servicecatalog-portfolio-status'
import { XAmzTargetSageMakerGetSearchSuggestionsRouter } from './x-amz-target-sage-maker-get-search-suggestions'
import { XAmzTargetSageMakerImportHubContentRouter } from './x-amz-target-sage-maker-import-hub-content'
import { XAmzTargetSageMakerListActionsRouter } from './x-amz-target-sage-maker-list-actions'
import { XAmzTargetSageMakerListAlgorithmsRouter } from './x-amz-target-sage-maker-list-algorithms'
import { XAmzTargetSageMakerListAliasesRouter } from './x-amz-target-sage-maker-list-aliases'
import { XAmzTargetSageMakerListAppImageConfigsRouter } from './x-amz-target-sage-maker-list-app-image-configs'
import { XAmzTargetSageMakerListAppsRouter } from './x-amz-target-sage-maker-list-apps'
import { XAmzTargetSageMakerListArtifactsRouter } from './x-amz-target-sage-maker-list-artifacts'
import { XAmzTargetSageMakerListAssociationsRouter } from './x-amz-target-sage-maker-list-associations'
import { XAmzTargetSageMakerListAutoMLJobsRouter } from './x-amz-target-sage-maker-list-auto-ml-jobs'
import { XAmzTargetSageMakerListCandidatesForAutoMLJobRouter } from './x-amz-target-sage-maker-list-candidates-for-auto-ml-job'
import { XAmzTargetSageMakerListCodeRepositoriesRouter } from './x-amz-target-sage-maker-list-code-repositories'
import { XAmzTargetSageMakerListCompilationJobsRouter } from './x-amz-target-sage-maker-list-compilation-jobs'
import { XAmzTargetSageMakerListContextsRouter } from './x-amz-target-sage-maker-list-contexts'
import { XAmzTargetSageMakerListDataQualityJobDefinitionsRouter } from './x-amz-target-sage-maker-list-data-quality-job-definitions'
import { XAmzTargetSageMakerListDeviceFleetsRouter } from './x-amz-target-sage-maker-list-device-fleets'
import { XAmzTargetSageMakerListDevicesRouter } from './x-amz-target-sage-maker-list-devices'
import { XAmzTargetSageMakerListDomainsRouter } from './x-amz-target-sage-maker-list-domains'
import { XAmzTargetSageMakerListEdgeDeploymentPlansRouter } from './x-amz-target-sage-maker-list-edge-deployment-plans'
import { XAmzTargetSageMakerListEdgePackagingJobsRouter } from './x-amz-target-sage-maker-list-edge-packaging-jobs'
import { XAmzTargetSageMakerListEndpointConfigsRouter } from './x-amz-target-sage-maker-list-endpoint-configs'
import { XAmzTargetSageMakerListEndpointsRouter } from './x-amz-target-sage-maker-list-endpoints'
import { XAmzTargetSageMakerListExperimentsRouter } from './x-amz-target-sage-maker-list-experiments'
import { XAmzTargetSageMakerListFeatureGroupsRouter } from './x-amz-target-sage-maker-list-feature-groups'
import { XAmzTargetSageMakerListFlowDefinitionsRouter } from './x-amz-target-sage-maker-list-flow-definitions'
import { XAmzTargetSageMakerListHubContentVersionsRouter } from './x-amz-target-sage-maker-list-hub-content-versions'
import { XAmzTargetSageMakerListHubContentsRouter } from './x-amz-target-sage-maker-list-hub-contents'
import { XAmzTargetSageMakerListHubsRouter } from './x-amz-target-sage-maker-list-hubs'
import { XAmzTargetSageMakerListHumanTaskUisRouter } from './x-amz-target-sage-maker-list-human-task-uis'
import { XAmzTargetSageMakerListHyperParameterTuningJobsRouter } from './x-amz-target-sage-maker-list-hyper-parameter-tuning-jobs'
import { XAmzTargetSageMakerListImageVersionsRouter } from './x-amz-target-sage-maker-list-image-versions'
import { XAmzTargetSageMakerListImagesRouter } from './x-amz-target-sage-maker-list-images'
import { XAmzTargetSageMakerListInferenceExperimentsRouter } from './x-amz-target-sage-maker-list-inference-experiments'
import { XAmzTargetSageMakerListInferenceRecommendationsJobStepsRouter } from './x-amz-target-sage-maker-list-inference-recommendations-job-steps'
import { XAmzTargetSageMakerListInferenceRecommendationsJobsRouter } from './x-amz-target-sage-maker-list-inference-recommendations-jobs'
import { XAmzTargetSageMakerListLabelingJobsRouter } from './x-amz-target-sage-maker-list-labeling-jobs'
import { XAmzTargetSageMakerListLabelingJobsForWorkteamRouter } from './x-amz-target-sage-maker-list-labeling-jobs-for-workteam'
import { XAmzTargetSageMakerListLineageGroupsRouter } from './x-amz-target-sage-maker-list-lineage-groups'
import { XAmzTargetSageMakerListModelBiasJobDefinitionsRouter } from './x-amz-target-sage-maker-list-model-bias-job-definitions'
import { XAmzTargetSageMakerListModelCardExportJobsRouter } from './x-amz-target-sage-maker-list-model-card-export-jobs'
import { XAmzTargetSageMakerListModelCardVersionsRouter } from './x-amz-target-sage-maker-list-model-card-versions'
import { XAmzTargetSageMakerListModelCardsRouter } from './x-amz-target-sage-maker-list-model-cards'
import { XAmzTargetSageMakerListModelExplainabilityJobDefinitionsRouter } from './x-amz-target-sage-maker-list-model-explainability-job-definitions'
import { XAmzTargetSageMakerListModelMetadataRouter } from './x-amz-target-sage-maker-list-model-metadata'
import { XAmzTargetSageMakerListModelPackageGroupsRouter } from './x-amz-target-sage-maker-list-model-package-groups'
import { XAmzTargetSageMakerListModelPackagesRouter } from './x-amz-target-sage-maker-list-model-packages'
import { XAmzTargetSageMakerListModelQualityJobDefinitionsRouter } from './x-amz-target-sage-maker-list-model-quality-job-definitions'
import { XAmzTargetSageMakerListModelsRouter } from './x-amz-target-sage-maker-list-models'
import { XAmzTargetSageMakerListMonitoringAlertHistoryRouter } from './x-amz-target-sage-maker-list-monitoring-alert-history'
import { XAmzTargetSageMakerListMonitoringAlertsRouter } from './x-amz-target-sage-maker-list-monitoring-alerts'
import { XAmzTargetSageMakerListMonitoringExecutionsRouter } from './x-amz-target-sage-maker-list-monitoring-executions'
import { XAmzTargetSageMakerListMonitoringSchedulesRouter } from './x-amz-target-sage-maker-list-monitoring-schedules'
import { XAmzTargetSageMakerListNotebookInstanceLifecycleConfigsRouter } from './x-amz-target-sage-maker-list-notebook-instance-lifecycle-configs'
import { XAmzTargetSageMakerListNotebookInstancesRouter } from './x-amz-target-sage-maker-list-notebook-instances'
import { XAmzTargetSageMakerListPipelineExecutionStepsRouter } from './x-amz-target-sage-maker-list-pipeline-execution-steps'
import { XAmzTargetSageMakerListPipelineExecutionsRouter } from './x-amz-target-sage-maker-list-pipeline-executions'
import { XAmzTargetSageMakerListPipelineParametersForExecutionRouter } from './x-amz-target-sage-maker-list-pipeline-parameters-for-execution'
import { XAmzTargetSageMakerListPipelinesRouter } from './x-amz-target-sage-maker-list-pipelines'
import { XAmzTargetSageMakerListProcessingJobsRouter } from './x-amz-target-sage-maker-list-processing-jobs'
import { XAmzTargetSageMakerListProjectsRouter } from './x-amz-target-sage-maker-list-projects'
import { XAmzTargetSageMakerListSpacesRouter } from './x-amz-target-sage-maker-list-spaces'
import { XAmzTargetSageMakerListStageDevicesRouter } from './x-amz-target-sage-maker-list-stage-devices'
import { XAmzTargetSageMakerListStudioLifecycleConfigsRouter } from './x-amz-target-sage-maker-list-studio-lifecycle-configs'
import { XAmzTargetSageMakerListSubscribedWorkteamsRouter } from './x-amz-target-sage-maker-list-subscribed-workteams'
import { XAmzTargetSageMakerListTagsRouter } from './x-amz-target-sage-maker-list-tags'
import { XAmzTargetSageMakerListTrainingJobsRouter } from './x-amz-target-sage-maker-list-training-jobs'
import { XAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobRouter } from './x-amz-target-sage-maker-list-training-jobs-for-hyper-parameter-tuning-job'
import { XAmzTargetSageMakerListTransformJobsRouter } from './x-amz-target-sage-maker-list-transform-jobs'
import { XAmzTargetSageMakerListTrialComponentsRouter } from './x-amz-target-sage-maker-list-trial-components'
import { XAmzTargetSageMakerListTrialsRouter } from './x-amz-target-sage-maker-list-trials'
import { XAmzTargetSageMakerListUserProfilesRouter } from './x-amz-target-sage-maker-list-user-profiles'
import { XAmzTargetSageMakerListWorkforcesRouter } from './x-amz-target-sage-maker-list-workforces'
import { XAmzTargetSageMakerListWorkteamsRouter } from './x-amz-target-sage-maker-list-workteams'
import { XAmzTargetSageMakerPutModelPackageGroupPolicyRouter } from './x-amz-target-sage-maker-put-model-package-group-policy'
import { XAmzTargetSageMakerQueryLineageRouter } from './x-amz-target-sage-maker-query-lineage'
import { XAmzTargetSageMakerRegisterDevicesRouter } from './x-amz-target-sage-maker-register-devices'
import { XAmzTargetSageMakerRenderUiTemplateRouter } from './x-amz-target-sage-maker-render-ui-template'
import { XAmzTargetSageMakerRetryPipelineExecutionRouter } from './x-amz-target-sage-maker-retry-pipeline-execution'
import { XAmzTargetSageMakerSearchRouter } from './x-amz-target-sage-maker-search'
import { XAmzTargetSageMakerSendPipelineExecutionStepFailureRouter } from './x-amz-target-sage-maker-send-pipeline-execution-step-failure'
import { XAmzTargetSageMakerSendPipelineExecutionStepSuccessRouter } from './x-amz-target-sage-maker-send-pipeline-execution-step-success'
import { XAmzTargetSageMakerStartEdgeDeploymentStageRouter } from './x-amz-target-sage-maker-start-edge-deployment-stage'
import { XAmzTargetSageMakerStartInferenceExperimentRouter } from './x-amz-target-sage-maker-start-inference-experiment'
import { XAmzTargetSageMakerStartMonitoringScheduleRouter } from './x-amz-target-sage-maker-start-monitoring-schedule'
import { XAmzTargetSageMakerStartNotebookInstanceRouter } from './x-amz-target-sage-maker-start-notebook-instance'
import { XAmzTargetSageMakerStartPipelineExecutionRouter } from './x-amz-target-sage-maker-start-pipeline-execution'
import { XAmzTargetSageMakerStopAutoMLJobRouter } from './x-amz-target-sage-maker-stop-auto-ml-job'
import { XAmzTargetSageMakerStopCompilationJobRouter } from './x-amz-target-sage-maker-stop-compilation-job'
import { XAmzTargetSageMakerStopEdgeDeploymentStageRouter } from './x-amz-target-sage-maker-stop-edge-deployment-stage'
import { XAmzTargetSageMakerStopEdgePackagingJobRouter } from './x-amz-target-sage-maker-stop-edge-packaging-job'
import { XAmzTargetSageMakerStopHyperParameterTuningJobRouter } from './x-amz-target-sage-maker-stop-hyper-parameter-tuning-job'
import { XAmzTargetSageMakerStopInferenceExperimentRouter } from './x-amz-target-sage-maker-stop-inference-experiment'
import { XAmzTargetSageMakerStopInferenceRecommendationsJobRouter } from './x-amz-target-sage-maker-stop-inference-recommendations-job'
import { XAmzTargetSageMakerStopLabelingJobRouter } from './x-amz-target-sage-maker-stop-labeling-job'
import { XAmzTargetSageMakerStopMonitoringScheduleRouter } from './x-amz-target-sage-maker-stop-monitoring-schedule'
import { XAmzTargetSageMakerStopNotebookInstanceRouter } from './x-amz-target-sage-maker-stop-notebook-instance'
import { XAmzTargetSageMakerStopPipelineExecutionRouter } from './x-amz-target-sage-maker-stop-pipeline-execution'
import { XAmzTargetSageMakerStopProcessingJobRouter } from './x-amz-target-sage-maker-stop-processing-job'
import { XAmzTargetSageMakerStopTrainingJobRouter } from './x-amz-target-sage-maker-stop-training-job'
import { XAmzTargetSageMakerStopTransformJobRouter } from './x-amz-target-sage-maker-stop-transform-job'
import { XAmzTargetSageMakerUpdateActionRouter } from './x-amz-target-sage-maker-update-action'
import { XAmzTargetSageMakerUpdateAppImageConfigRouter } from './x-amz-target-sage-maker-update-app-image-config'
import { XAmzTargetSageMakerUpdateArtifactRouter } from './x-amz-target-sage-maker-update-artifact'
import { XAmzTargetSageMakerUpdateCodeRepositoryRouter } from './x-amz-target-sage-maker-update-code-repository'
import { XAmzTargetSageMakerUpdateContextRouter } from './x-amz-target-sage-maker-update-context'
import { XAmzTargetSageMakerUpdateDeviceFleetRouter } from './x-amz-target-sage-maker-update-device-fleet'
import { XAmzTargetSageMakerUpdateDevicesRouter } from './x-amz-target-sage-maker-update-devices'
import { XAmzTargetSageMakerUpdateDomainRouter } from './x-amz-target-sage-maker-update-domain'
import { XAmzTargetSageMakerUpdateEndpointRouter } from './x-amz-target-sage-maker-update-endpoint'
import { XAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesRouter } from './x-amz-target-sage-maker-update-endpoint-weights-and-capacities'
import { XAmzTargetSageMakerUpdateExperimentRouter } from './x-amz-target-sage-maker-update-experiment'
import { XAmzTargetSageMakerUpdateFeatureGroupRouter } from './x-amz-target-sage-maker-update-feature-group'
import { XAmzTargetSageMakerUpdateFeatureMetadataRouter } from './x-amz-target-sage-maker-update-feature-metadata'
import { XAmzTargetSageMakerUpdateHubRouter } from './x-amz-target-sage-maker-update-hub'
import { XAmzTargetSageMakerUpdateImageRouter } from './x-amz-target-sage-maker-update-image'
import { XAmzTargetSageMakerUpdateImageVersionRouter } from './x-amz-target-sage-maker-update-image-version'
import { XAmzTargetSageMakerUpdateInferenceExperimentRouter } from './x-amz-target-sage-maker-update-inference-experiment'
import { XAmzTargetSageMakerUpdateModelCardRouter } from './x-amz-target-sage-maker-update-model-card'
import { XAmzTargetSageMakerUpdateModelPackageRouter } from './x-amz-target-sage-maker-update-model-package'
import { XAmzTargetSageMakerUpdateMonitoringAlertRouter } from './x-amz-target-sage-maker-update-monitoring-alert'
import { XAmzTargetSageMakerUpdateMonitoringScheduleRouter } from './x-amz-target-sage-maker-update-monitoring-schedule'
import { XAmzTargetSageMakerUpdateNotebookInstanceRouter } from './x-amz-target-sage-maker-update-notebook-instance'
import { XAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigRouter } from './x-amz-target-sage-maker-update-notebook-instance-lifecycle-config'
import { XAmzTargetSageMakerUpdatePipelineRouter } from './x-amz-target-sage-maker-update-pipeline'
import { XAmzTargetSageMakerUpdatePipelineExecutionRouter } from './x-amz-target-sage-maker-update-pipeline-execution'
import { XAmzTargetSageMakerUpdateProjectRouter } from './x-amz-target-sage-maker-update-project'
import { XAmzTargetSageMakerUpdateSpaceRouter } from './x-amz-target-sage-maker-update-space'
import { XAmzTargetSageMakerUpdateTrainingJobRouter } from './x-amz-target-sage-maker-update-training-job'
import { XAmzTargetSageMakerUpdateTrialRouter } from './x-amz-target-sage-maker-update-trial'
import { XAmzTargetSageMakerUpdateTrialComponentRouter } from './x-amz-target-sage-maker-update-trial-component'
import { XAmzTargetSageMakerUpdateUserProfileRouter } from './x-amz-target-sage-maker-update-user-profile'
import { XAmzTargetSageMakerUpdateWorkforceRouter } from './x-amz-target-sage-maker-update-workforce'
import { XAmzTargetSageMakerUpdateWorkteamRouter } from './x-amz-target-sage-maker-update-workteam'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetSageMakerAddAssociation: XAmzTargetSageMakerAddAssociationRouter,
  XAmzTargetSageMakerAddTags: XAmzTargetSageMakerAddTagsRouter,
  XAmzTargetSageMakerAssociateTrialComponent: XAmzTargetSageMakerAssociateTrialComponentRouter,
  XAmzTargetSageMakerBatchDescribeModelPackage: XAmzTargetSageMakerBatchDescribeModelPackageRouter,
  XAmzTargetSageMakerCreateAction: XAmzTargetSageMakerCreateActionRouter,
  XAmzTargetSageMakerCreateAlgorithm: XAmzTargetSageMakerCreateAlgorithmRouter,
  XAmzTargetSageMakerCreateApp: XAmzTargetSageMakerCreateAppRouter,
  XAmzTargetSageMakerCreateAppImageConfig: XAmzTargetSageMakerCreateAppImageConfigRouter,
  XAmzTargetSageMakerCreateArtifact: XAmzTargetSageMakerCreateArtifactRouter,
  XAmzTargetSageMakerCreateAutoMLJob: XAmzTargetSageMakerCreateAutoMLJobRouter,
  XAmzTargetSageMakerCreateAutoMLJobV2: XAmzTargetSageMakerCreateAutoMLJobV2Router,
  XAmzTargetSageMakerCreateCodeRepository: XAmzTargetSageMakerCreateCodeRepositoryRouter,
  XAmzTargetSageMakerCreateCompilationJob: XAmzTargetSageMakerCreateCompilationJobRouter,
  XAmzTargetSageMakerCreateContext: XAmzTargetSageMakerCreateContextRouter,
  XAmzTargetSageMakerCreateDataQualityJobDefinition:
    XAmzTargetSageMakerCreateDataQualityJobDefinitionRouter,
  XAmzTargetSageMakerCreateDeviceFleet: XAmzTargetSageMakerCreateDeviceFleetRouter,
  XAmzTargetSageMakerCreateDomain: XAmzTargetSageMakerCreateDomainRouter,
  XAmzTargetSageMakerCreateEdgeDeploymentPlan: XAmzTargetSageMakerCreateEdgeDeploymentPlanRouter,
  XAmzTargetSageMakerCreateEdgeDeploymentStage: XAmzTargetSageMakerCreateEdgeDeploymentStageRouter,
  XAmzTargetSageMakerCreateEdgePackagingJob: XAmzTargetSageMakerCreateEdgePackagingJobRouter,
  XAmzTargetSageMakerCreateEndpoint: XAmzTargetSageMakerCreateEndpointRouter,
  XAmzTargetSageMakerCreateEndpointConfig: XAmzTargetSageMakerCreateEndpointConfigRouter,
  XAmzTargetSageMakerCreateExperiment: XAmzTargetSageMakerCreateExperimentRouter,
  XAmzTargetSageMakerCreateFeatureGroup: XAmzTargetSageMakerCreateFeatureGroupRouter,
  XAmzTargetSageMakerCreateFlowDefinition: XAmzTargetSageMakerCreateFlowDefinitionRouter,
  XAmzTargetSageMakerCreateHub: XAmzTargetSageMakerCreateHubRouter,
  XAmzTargetSageMakerCreateHumanTaskUi: XAmzTargetSageMakerCreateHumanTaskUiRouter,
  XAmzTargetSageMakerCreateHyperParameterTuningJob:
    XAmzTargetSageMakerCreateHyperParameterTuningJobRouter,
  XAmzTargetSageMakerCreateImage: XAmzTargetSageMakerCreateImageRouter,
  XAmzTargetSageMakerCreateImageVersion: XAmzTargetSageMakerCreateImageVersionRouter,
  XAmzTargetSageMakerCreateInferenceExperiment: XAmzTargetSageMakerCreateInferenceExperimentRouter,
  XAmzTargetSageMakerCreateInferenceRecommendationsJob:
    XAmzTargetSageMakerCreateInferenceRecommendationsJobRouter,
  XAmzTargetSageMakerCreateLabelingJob: XAmzTargetSageMakerCreateLabelingJobRouter,
  XAmzTargetSageMakerCreateModel: XAmzTargetSageMakerCreateModelRouter,
  XAmzTargetSageMakerCreateModelBiasJobDefinition:
    XAmzTargetSageMakerCreateModelBiasJobDefinitionRouter,
  XAmzTargetSageMakerCreateModelCard: XAmzTargetSageMakerCreateModelCardRouter,
  XAmzTargetSageMakerCreateModelCardExportJob: XAmzTargetSageMakerCreateModelCardExportJobRouter,
  XAmzTargetSageMakerCreateModelExplainabilityJobDefinition:
    XAmzTargetSageMakerCreateModelExplainabilityJobDefinitionRouter,
  XAmzTargetSageMakerCreateModelPackage: XAmzTargetSageMakerCreateModelPackageRouter,
  XAmzTargetSageMakerCreateModelPackageGroup: XAmzTargetSageMakerCreateModelPackageGroupRouter,
  XAmzTargetSageMakerCreateModelQualityJobDefinition:
    XAmzTargetSageMakerCreateModelQualityJobDefinitionRouter,
  XAmzTargetSageMakerCreateMonitoringSchedule: XAmzTargetSageMakerCreateMonitoringScheduleRouter,
  XAmzTargetSageMakerCreateNotebookInstance: XAmzTargetSageMakerCreateNotebookInstanceRouter,
  XAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig:
    XAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigRouter,
  XAmzTargetSageMakerCreatePipeline: XAmzTargetSageMakerCreatePipelineRouter,
  XAmzTargetSageMakerCreatePresignedDomainUrl: XAmzTargetSageMakerCreatePresignedDomainUrlRouter,
  XAmzTargetSageMakerCreatePresignedNotebookInstanceUrl:
    XAmzTargetSageMakerCreatePresignedNotebookInstanceUrlRouter,
  XAmzTargetSageMakerCreateProcessingJob: XAmzTargetSageMakerCreateProcessingJobRouter,
  XAmzTargetSageMakerCreateProject: XAmzTargetSageMakerCreateProjectRouter,
  XAmzTargetSageMakerCreateSpace: XAmzTargetSageMakerCreateSpaceRouter,
  XAmzTargetSageMakerCreateStudioLifecycleConfig:
    XAmzTargetSageMakerCreateStudioLifecycleConfigRouter,
  XAmzTargetSageMakerCreateTrainingJob: XAmzTargetSageMakerCreateTrainingJobRouter,
  XAmzTargetSageMakerCreateTransformJob: XAmzTargetSageMakerCreateTransformJobRouter,
  XAmzTargetSageMakerCreateTrial: XAmzTargetSageMakerCreateTrialRouter,
  XAmzTargetSageMakerCreateTrialComponent: XAmzTargetSageMakerCreateTrialComponentRouter,
  XAmzTargetSageMakerCreateUserProfile: XAmzTargetSageMakerCreateUserProfileRouter,
  XAmzTargetSageMakerCreateWorkforce: XAmzTargetSageMakerCreateWorkforceRouter,
  XAmzTargetSageMakerCreateWorkteam: XAmzTargetSageMakerCreateWorkteamRouter,
  XAmzTargetSageMakerDeleteAction: XAmzTargetSageMakerDeleteActionRouter,
  XAmzTargetSageMakerDeleteAlgorithm: XAmzTargetSageMakerDeleteAlgorithmRouter,
  XAmzTargetSageMakerDeleteApp: XAmzTargetSageMakerDeleteAppRouter,
  XAmzTargetSageMakerDeleteAppImageConfig: XAmzTargetSageMakerDeleteAppImageConfigRouter,
  XAmzTargetSageMakerDeleteArtifact: XAmzTargetSageMakerDeleteArtifactRouter,
  XAmzTargetSageMakerDeleteAssociation: XAmzTargetSageMakerDeleteAssociationRouter,
  XAmzTargetSageMakerDeleteCodeRepository: XAmzTargetSageMakerDeleteCodeRepositoryRouter,
  XAmzTargetSageMakerDeleteContext: XAmzTargetSageMakerDeleteContextRouter,
  XAmzTargetSageMakerDeleteDataQualityJobDefinition:
    XAmzTargetSageMakerDeleteDataQualityJobDefinitionRouter,
  XAmzTargetSageMakerDeleteDeviceFleet: XAmzTargetSageMakerDeleteDeviceFleetRouter,
  XAmzTargetSageMakerDeleteDomain: XAmzTargetSageMakerDeleteDomainRouter,
  XAmzTargetSageMakerDeleteEdgeDeploymentPlan: XAmzTargetSageMakerDeleteEdgeDeploymentPlanRouter,
  XAmzTargetSageMakerDeleteEdgeDeploymentStage: XAmzTargetSageMakerDeleteEdgeDeploymentStageRouter,
  XAmzTargetSageMakerDeleteEndpoint: XAmzTargetSageMakerDeleteEndpointRouter,
  XAmzTargetSageMakerDeleteEndpointConfig: XAmzTargetSageMakerDeleteEndpointConfigRouter,
  XAmzTargetSageMakerDeleteExperiment: XAmzTargetSageMakerDeleteExperimentRouter,
  XAmzTargetSageMakerDeleteFeatureGroup: XAmzTargetSageMakerDeleteFeatureGroupRouter,
  XAmzTargetSageMakerDeleteFlowDefinition: XAmzTargetSageMakerDeleteFlowDefinitionRouter,
  XAmzTargetSageMakerDeleteHub: XAmzTargetSageMakerDeleteHubRouter,
  XAmzTargetSageMakerDeleteHubContent: XAmzTargetSageMakerDeleteHubContentRouter,
  XAmzTargetSageMakerDeleteHumanTaskUi: XAmzTargetSageMakerDeleteHumanTaskUiRouter,
  XAmzTargetSageMakerDeleteImage: XAmzTargetSageMakerDeleteImageRouter,
  XAmzTargetSageMakerDeleteImageVersion: XAmzTargetSageMakerDeleteImageVersionRouter,
  XAmzTargetSageMakerDeleteInferenceExperiment: XAmzTargetSageMakerDeleteInferenceExperimentRouter,
  XAmzTargetSageMakerDeleteModel: XAmzTargetSageMakerDeleteModelRouter,
  XAmzTargetSageMakerDeleteModelBiasJobDefinition:
    XAmzTargetSageMakerDeleteModelBiasJobDefinitionRouter,
  XAmzTargetSageMakerDeleteModelCard: XAmzTargetSageMakerDeleteModelCardRouter,
  XAmzTargetSageMakerDeleteModelExplainabilityJobDefinition:
    XAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionRouter,
  XAmzTargetSageMakerDeleteModelPackage: XAmzTargetSageMakerDeleteModelPackageRouter,
  XAmzTargetSageMakerDeleteModelPackageGroup: XAmzTargetSageMakerDeleteModelPackageGroupRouter,
  XAmzTargetSageMakerDeleteModelPackageGroupPolicy:
    XAmzTargetSageMakerDeleteModelPackageGroupPolicyRouter,
  XAmzTargetSageMakerDeleteModelQualityJobDefinition:
    XAmzTargetSageMakerDeleteModelQualityJobDefinitionRouter,
  XAmzTargetSageMakerDeleteMonitoringSchedule: XAmzTargetSageMakerDeleteMonitoringScheduleRouter,
  XAmzTargetSageMakerDeleteNotebookInstance: XAmzTargetSageMakerDeleteNotebookInstanceRouter,
  XAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig:
    XAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigRouter,
  XAmzTargetSageMakerDeletePipeline: XAmzTargetSageMakerDeletePipelineRouter,
  XAmzTargetSageMakerDeleteProject: XAmzTargetSageMakerDeleteProjectRouter,
  XAmzTargetSageMakerDeleteSpace: XAmzTargetSageMakerDeleteSpaceRouter,
  XAmzTargetSageMakerDeleteStudioLifecycleConfig:
    XAmzTargetSageMakerDeleteStudioLifecycleConfigRouter,
  XAmzTargetSageMakerDeleteTags: XAmzTargetSageMakerDeleteTagsRouter,
  XAmzTargetSageMakerDeleteTrial: XAmzTargetSageMakerDeleteTrialRouter,
  XAmzTargetSageMakerDeleteTrialComponent: XAmzTargetSageMakerDeleteTrialComponentRouter,
  XAmzTargetSageMakerDeleteUserProfile: XAmzTargetSageMakerDeleteUserProfileRouter,
  XAmzTargetSageMakerDeleteWorkforce: XAmzTargetSageMakerDeleteWorkforceRouter,
  XAmzTargetSageMakerDeleteWorkteam: XAmzTargetSageMakerDeleteWorkteamRouter,
  XAmzTargetSageMakerDeregisterDevices: XAmzTargetSageMakerDeregisterDevicesRouter,
  XAmzTargetSageMakerDescribeAction: XAmzTargetSageMakerDescribeActionRouter,
  XAmzTargetSageMakerDescribeAlgorithm: XAmzTargetSageMakerDescribeAlgorithmRouter,
  XAmzTargetSageMakerDescribeApp: XAmzTargetSageMakerDescribeAppRouter,
  XAmzTargetSageMakerDescribeAppImageConfig: XAmzTargetSageMakerDescribeAppImageConfigRouter,
  XAmzTargetSageMakerDescribeArtifact: XAmzTargetSageMakerDescribeArtifactRouter,
  XAmzTargetSageMakerDescribeAutoMLJob: XAmzTargetSageMakerDescribeAutoMLJobRouter,
  XAmzTargetSageMakerDescribeAutoMLJobV2: XAmzTargetSageMakerDescribeAutoMLJobV2Router,
  XAmzTargetSageMakerDescribeCodeRepository: XAmzTargetSageMakerDescribeCodeRepositoryRouter,
  XAmzTargetSageMakerDescribeCompilationJob: XAmzTargetSageMakerDescribeCompilationJobRouter,
  XAmzTargetSageMakerDescribeContext: XAmzTargetSageMakerDescribeContextRouter,
  XAmzTargetSageMakerDescribeDataQualityJobDefinition:
    XAmzTargetSageMakerDescribeDataQualityJobDefinitionRouter,
  XAmzTargetSageMakerDescribeDevice: XAmzTargetSageMakerDescribeDeviceRouter,
  XAmzTargetSageMakerDescribeDeviceFleet: XAmzTargetSageMakerDescribeDeviceFleetRouter,
  XAmzTargetSageMakerDescribeDomain: XAmzTargetSageMakerDescribeDomainRouter,
  XAmzTargetSageMakerDescribeEdgeDeploymentPlan:
    XAmzTargetSageMakerDescribeEdgeDeploymentPlanRouter,
  XAmzTargetSageMakerDescribeEdgePackagingJob: XAmzTargetSageMakerDescribeEdgePackagingJobRouter,
  XAmzTargetSageMakerDescribeEndpoint: XAmzTargetSageMakerDescribeEndpointRouter,
  XAmzTargetSageMakerDescribeEndpointConfig: XAmzTargetSageMakerDescribeEndpointConfigRouter,
  XAmzTargetSageMakerDescribeExperiment: XAmzTargetSageMakerDescribeExperimentRouter,
  XAmzTargetSageMakerDescribeFeatureGroup: XAmzTargetSageMakerDescribeFeatureGroupRouter,
  XAmzTargetSageMakerDescribeFeatureMetadata: XAmzTargetSageMakerDescribeFeatureMetadataRouter,
  XAmzTargetSageMakerDescribeFlowDefinition: XAmzTargetSageMakerDescribeFlowDefinitionRouter,
  XAmzTargetSageMakerDescribeHub: XAmzTargetSageMakerDescribeHubRouter,
  XAmzTargetSageMakerDescribeHubContent: XAmzTargetSageMakerDescribeHubContentRouter,
  XAmzTargetSageMakerDescribeHumanTaskUi: XAmzTargetSageMakerDescribeHumanTaskUiRouter,
  XAmzTargetSageMakerDescribeHyperParameterTuningJob:
    XAmzTargetSageMakerDescribeHyperParameterTuningJobRouter,
  XAmzTargetSageMakerDescribeImage: XAmzTargetSageMakerDescribeImageRouter,
  XAmzTargetSageMakerDescribeImageVersion: XAmzTargetSageMakerDescribeImageVersionRouter,
  XAmzTargetSageMakerDescribeInferenceExperiment:
    XAmzTargetSageMakerDescribeInferenceExperimentRouter,
  XAmzTargetSageMakerDescribeInferenceRecommendationsJob:
    XAmzTargetSageMakerDescribeInferenceRecommendationsJobRouter,
  XAmzTargetSageMakerDescribeLabelingJob: XAmzTargetSageMakerDescribeLabelingJobRouter,
  XAmzTargetSageMakerDescribeLineageGroup: XAmzTargetSageMakerDescribeLineageGroupRouter,
  XAmzTargetSageMakerDescribeModel: XAmzTargetSageMakerDescribeModelRouter,
  XAmzTargetSageMakerDescribeModelBiasJobDefinition:
    XAmzTargetSageMakerDescribeModelBiasJobDefinitionRouter,
  XAmzTargetSageMakerDescribeModelCard: XAmzTargetSageMakerDescribeModelCardRouter,
  XAmzTargetSageMakerDescribeModelCardExportJob:
    XAmzTargetSageMakerDescribeModelCardExportJobRouter,
  XAmzTargetSageMakerDescribeModelExplainabilityJobDefinition:
    XAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionRouter,
  XAmzTargetSageMakerDescribeModelPackage: XAmzTargetSageMakerDescribeModelPackageRouter,
  XAmzTargetSageMakerDescribeModelPackageGroup: XAmzTargetSageMakerDescribeModelPackageGroupRouter,
  XAmzTargetSageMakerDescribeModelQualityJobDefinition:
    XAmzTargetSageMakerDescribeModelQualityJobDefinitionRouter,
  XAmzTargetSageMakerDescribeMonitoringSchedule:
    XAmzTargetSageMakerDescribeMonitoringScheduleRouter,
  XAmzTargetSageMakerDescribeNotebookInstance: XAmzTargetSageMakerDescribeNotebookInstanceRouter,
  XAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig:
    XAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigRouter,
  XAmzTargetSageMakerDescribePipeline: XAmzTargetSageMakerDescribePipelineRouter,
  XAmzTargetSageMakerDescribePipelineDefinitionForExecution:
    XAmzTargetSageMakerDescribePipelineDefinitionForExecutionRouter,
  XAmzTargetSageMakerDescribePipelineExecution: XAmzTargetSageMakerDescribePipelineExecutionRouter,
  XAmzTargetSageMakerDescribeProcessingJob: XAmzTargetSageMakerDescribeProcessingJobRouter,
  XAmzTargetSageMakerDescribeProject: XAmzTargetSageMakerDescribeProjectRouter,
  XAmzTargetSageMakerDescribeSpace: XAmzTargetSageMakerDescribeSpaceRouter,
  XAmzTargetSageMakerDescribeStudioLifecycleConfig:
    XAmzTargetSageMakerDescribeStudioLifecycleConfigRouter,
  XAmzTargetSageMakerDescribeSubscribedWorkteam:
    XAmzTargetSageMakerDescribeSubscribedWorkteamRouter,
  XAmzTargetSageMakerDescribeTrainingJob: XAmzTargetSageMakerDescribeTrainingJobRouter,
  XAmzTargetSageMakerDescribeTransformJob: XAmzTargetSageMakerDescribeTransformJobRouter,
  XAmzTargetSageMakerDescribeTrial: XAmzTargetSageMakerDescribeTrialRouter,
  XAmzTargetSageMakerDescribeTrialComponent: XAmzTargetSageMakerDescribeTrialComponentRouter,
  XAmzTargetSageMakerDescribeUserProfile: XAmzTargetSageMakerDescribeUserProfileRouter,
  XAmzTargetSageMakerDescribeWorkforce: XAmzTargetSageMakerDescribeWorkforceRouter,
  XAmzTargetSageMakerDescribeWorkteam: XAmzTargetSageMakerDescribeWorkteamRouter,
  XAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio:
    XAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioRouter,
  XAmzTargetSageMakerDisassociateTrialComponent:
    XAmzTargetSageMakerDisassociateTrialComponentRouter,
  XAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio:
    XAmzTargetSageMakerEnableSagemakerServicecatalogPortfolioRouter,
  XAmzTargetSageMakerGetDeviceFleetReport: XAmzTargetSageMakerGetDeviceFleetReportRouter,
  XAmzTargetSageMakerGetLineageGroupPolicy: XAmzTargetSageMakerGetLineageGroupPolicyRouter,
  XAmzTargetSageMakerGetModelPackageGroupPolicy:
    XAmzTargetSageMakerGetModelPackageGroupPolicyRouter,
  XAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus:
    XAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusRouter,
  XAmzTargetSageMakerGetSearchSuggestions: XAmzTargetSageMakerGetSearchSuggestionsRouter,
  XAmzTargetSageMakerImportHubContent: XAmzTargetSageMakerImportHubContentRouter,
  XAmzTargetSageMakerListActions: XAmzTargetSageMakerListActionsRouter,
  XAmzTargetSageMakerListAlgorithms: XAmzTargetSageMakerListAlgorithmsRouter,
  XAmzTargetSageMakerListAliases: XAmzTargetSageMakerListAliasesRouter,
  XAmzTargetSageMakerListAppImageConfigs: XAmzTargetSageMakerListAppImageConfigsRouter,
  XAmzTargetSageMakerListApps: XAmzTargetSageMakerListAppsRouter,
  XAmzTargetSageMakerListArtifacts: XAmzTargetSageMakerListArtifactsRouter,
  XAmzTargetSageMakerListAssociations: XAmzTargetSageMakerListAssociationsRouter,
  XAmzTargetSageMakerListAutoMLJobs: XAmzTargetSageMakerListAutoMLJobsRouter,
  XAmzTargetSageMakerListCandidatesForAutoMLJob:
    XAmzTargetSageMakerListCandidatesForAutoMLJobRouter,
  XAmzTargetSageMakerListCodeRepositories: XAmzTargetSageMakerListCodeRepositoriesRouter,
  XAmzTargetSageMakerListCompilationJobs: XAmzTargetSageMakerListCompilationJobsRouter,
  XAmzTargetSageMakerListContexts: XAmzTargetSageMakerListContextsRouter,
  XAmzTargetSageMakerListDataQualityJobDefinitions:
    XAmzTargetSageMakerListDataQualityJobDefinitionsRouter,
  XAmzTargetSageMakerListDeviceFleets: XAmzTargetSageMakerListDeviceFleetsRouter,
  XAmzTargetSageMakerListDevices: XAmzTargetSageMakerListDevicesRouter,
  XAmzTargetSageMakerListDomains: XAmzTargetSageMakerListDomainsRouter,
  XAmzTargetSageMakerListEdgeDeploymentPlans: XAmzTargetSageMakerListEdgeDeploymentPlansRouter,
  XAmzTargetSageMakerListEdgePackagingJobs: XAmzTargetSageMakerListEdgePackagingJobsRouter,
  XAmzTargetSageMakerListEndpointConfigs: XAmzTargetSageMakerListEndpointConfigsRouter,
  XAmzTargetSageMakerListEndpoints: XAmzTargetSageMakerListEndpointsRouter,
  XAmzTargetSageMakerListExperiments: XAmzTargetSageMakerListExperimentsRouter,
  XAmzTargetSageMakerListFeatureGroups: XAmzTargetSageMakerListFeatureGroupsRouter,
  XAmzTargetSageMakerListFlowDefinitions: XAmzTargetSageMakerListFlowDefinitionsRouter,
  XAmzTargetSageMakerListHubContentVersions: XAmzTargetSageMakerListHubContentVersionsRouter,
  XAmzTargetSageMakerListHubContents: XAmzTargetSageMakerListHubContentsRouter,
  XAmzTargetSageMakerListHubs: XAmzTargetSageMakerListHubsRouter,
  XAmzTargetSageMakerListHumanTaskUis: XAmzTargetSageMakerListHumanTaskUisRouter,
  XAmzTargetSageMakerListHyperParameterTuningJobs:
    XAmzTargetSageMakerListHyperParameterTuningJobsRouter,
  XAmzTargetSageMakerListImageVersions: XAmzTargetSageMakerListImageVersionsRouter,
  XAmzTargetSageMakerListImages: XAmzTargetSageMakerListImagesRouter,
  XAmzTargetSageMakerListInferenceExperiments: XAmzTargetSageMakerListInferenceExperimentsRouter,
  XAmzTargetSageMakerListInferenceRecommendationsJobSteps:
    XAmzTargetSageMakerListInferenceRecommendationsJobStepsRouter,
  XAmzTargetSageMakerListInferenceRecommendationsJobs:
    XAmzTargetSageMakerListInferenceRecommendationsJobsRouter,
  XAmzTargetSageMakerListLabelingJobs: XAmzTargetSageMakerListLabelingJobsRouter,
  XAmzTargetSageMakerListLabelingJobsForWorkteam:
    XAmzTargetSageMakerListLabelingJobsForWorkteamRouter,
  XAmzTargetSageMakerListLineageGroups: XAmzTargetSageMakerListLineageGroupsRouter,
  XAmzTargetSageMakerListModelBiasJobDefinitions:
    XAmzTargetSageMakerListModelBiasJobDefinitionsRouter,
  XAmzTargetSageMakerListModelCardExportJobs: XAmzTargetSageMakerListModelCardExportJobsRouter,
  XAmzTargetSageMakerListModelCardVersions: XAmzTargetSageMakerListModelCardVersionsRouter,
  XAmzTargetSageMakerListModelCards: XAmzTargetSageMakerListModelCardsRouter,
  XAmzTargetSageMakerListModelExplainabilityJobDefinitions:
    XAmzTargetSageMakerListModelExplainabilityJobDefinitionsRouter,
  XAmzTargetSageMakerListModelMetadata: XAmzTargetSageMakerListModelMetadataRouter,
  XAmzTargetSageMakerListModelPackageGroups: XAmzTargetSageMakerListModelPackageGroupsRouter,
  XAmzTargetSageMakerListModelPackages: XAmzTargetSageMakerListModelPackagesRouter,
  XAmzTargetSageMakerListModelQualityJobDefinitions:
    XAmzTargetSageMakerListModelQualityJobDefinitionsRouter,
  XAmzTargetSageMakerListModels: XAmzTargetSageMakerListModelsRouter,
  XAmzTargetSageMakerListMonitoringAlertHistory:
    XAmzTargetSageMakerListMonitoringAlertHistoryRouter,
  XAmzTargetSageMakerListMonitoringAlerts: XAmzTargetSageMakerListMonitoringAlertsRouter,
  XAmzTargetSageMakerListMonitoringExecutions: XAmzTargetSageMakerListMonitoringExecutionsRouter,
  XAmzTargetSageMakerListMonitoringSchedules: XAmzTargetSageMakerListMonitoringSchedulesRouter,
  XAmzTargetSageMakerListNotebookInstanceLifecycleConfigs:
    XAmzTargetSageMakerListNotebookInstanceLifecycleConfigsRouter,
  XAmzTargetSageMakerListNotebookInstances: XAmzTargetSageMakerListNotebookInstancesRouter,
  XAmzTargetSageMakerListPipelineExecutionSteps:
    XAmzTargetSageMakerListPipelineExecutionStepsRouter,
  XAmzTargetSageMakerListPipelineExecutions: XAmzTargetSageMakerListPipelineExecutionsRouter,
  XAmzTargetSageMakerListPipelineParametersForExecution:
    XAmzTargetSageMakerListPipelineParametersForExecutionRouter,
  XAmzTargetSageMakerListPipelines: XAmzTargetSageMakerListPipelinesRouter,
  XAmzTargetSageMakerListProcessingJobs: XAmzTargetSageMakerListProcessingJobsRouter,
  XAmzTargetSageMakerListProjects: XAmzTargetSageMakerListProjectsRouter,
  XAmzTargetSageMakerListSpaces: XAmzTargetSageMakerListSpacesRouter,
  XAmzTargetSageMakerListStageDevices: XAmzTargetSageMakerListStageDevicesRouter,
  XAmzTargetSageMakerListStudioLifecycleConfigs:
    XAmzTargetSageMakerListStudioLifecycleConfigsRouter,
  XAmzTargetSageMakerListSubscribedWorkteams: XAmzTargetSageMakerListSubscribedWorkteamsRouter,
  XAmzTargetSageMakerListTags: XAmzTargetSageMakerListTagsRouter,
  XAmzTargetSageMakerListTrainingJobs: XAmzTargetSageMakerListTrainingJobsRouter,
  XAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob:
    XAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobRouter,
  XAmzTargetSageMakerListTransformJobs: XAmzTargetSageMakerListTransformJobsRouter,
  XAmzTargetSageMakerListTrialComponents: XAmzTargetSageMakerListTrialComponentsRouter,
  XAmzTargetSageMakerListTrials: XAmzTargetSageMakerListTrialsRouter,
  XAmzTargetSageMakerListUserProfiles: XAmzTargetSageMakerListUserProfilesRouter,
  XAmzTargetSageMakerListWorkforces: XAmzTargetSageMakerListWorkforcesRouter,
  XAmzTargetSageMakerListWorkteams: XAmzTargetSageMakerListWorkteamsRouter,
  XAmzTargetSageMakerPutModelPackageGroupPolicy:
    XAmzTargetSageMakerPutModelPackageGroupPolicyRouter,
  XAmzTargetSageMakerQueryLineage: XAmzTargetSageMakerQueryLineageRouter,
  XAmzTargetSageMakerRegisterDevices: XAmzTargetSageMakerRegisterDevicesRouter,
  XAmzTargetSageMakerRenderUiTemplate: XAmzTargetSageMakerRenderUiTemplateRouter,
  XAmzTargetSageMakerRetryPipelineExecution: XAmzTargetSageMakerRetryPipelineExecutionRouter,
  XAmzTargetSageMakerSearch: XAmzTargetSageMakerSearchRouter,
  XAmzTargetSageMakerSendPipelineExecutionStepFailure:
    XAmzTargetSageMakerSendPipelineExecutionStepFailureRouter,
  XAmzTargetSageMakerSendPipelineExecutionStepSuccess:
    XAmzTargetSageMakerSendPipelineExecutionStepSuccessRouter,
  XAmzTargetSageMakerStartEdgeDeploymentStage: XAmzTargetSageMakerStartEdgeDeploymentStageRouter,
  XAmzTargetSageMakerStartInferenceExperiment: XAmzTargetSageMakerStartInferenceExperimentRouter,
  XAmzTargetSageMakerStartMonitoringSchedule: XAmzTargetSageMakerStartMonitoringScheduleRouter,
  XAmzTargetSageMakerStartNotebookInstance: XAmzTargetSageMakerStartNotebookInstanceRouter,
  XAmzTargetSageMakerStartPipelineExecution: XAmzTargetSageMakerStartPipelineExecutionRouter,
  XAmzTargetSageMakerStopAutoMLJob: XAmzTargetSageMakerStopAutoMLJobRouter,
  XAmzTargetSageMakerStopCompilationJob: XAmzTargetSageMakerStopCompilationJobRouter,
  XAmzTargetSageMakerStopEdgeDeploymentStage: XAmzTargetSageMakerStopEdgeDeploymentStageRouter,
  XAmzTargetSageMakerStopEdgePackagingJob: XAmzTargetSageMakerStopEdgePackagingJobRouter,
  XAmzTargetSageMakerStopHyperParameterTuningJob:
    XAmzTargetSageMakerStopHyperParameterTuningJobRouter,
  XAmzTargetSageMakerStopInferenceExperiment: XAmzTargetSageMakerStopInferenceExperimentRouter,
  XAmzTargetSageMakerStopInferenceRecommendationsJob:
    XAmzTargetSageMakerStopInferenceRecommendationsJobRouter,
  XAmzTargetSageMakerStopLabelingJob: XAmzTargetSageMakerStopLabelingJobRouter,
  XAmzTargetSageMakerStopMonitoringSchedule: XAmzTargetSageMakerStopMonitoringScheduleRouter,
  XAmzTargetSageMakerStopNotebookInstance: XAmzTargetSageMakerStopNotebookInstanceRouter,
  XAmzTargetSageMakerStopPipelineExecution: XAmzTargetSageMakerStopPipelineExecutionRouter,
  XAmzTargetSageMakerStopProcessingJob: XAmzTargetSageMakerStopProcessingJobRouter,
  XAmzTargetSageMakerStopTrainingJob: XAmzTargetSageMakerStopTrainingJobRouter,
  XAmzTargetSageMakerStopTransformJob: XAmzTargetSageMakerStopTransformJobRouter,
  XAmzTargetSageMakerUpdateAction: XAmzTargetSageMakerUpdateActionRouter,
  XAmzTargetSageMakerUpdateAppImageConfig: XAmzTargetSageMakerUpdateAppImageConfigRouter,
  XAmzTargetSageMakerUpdateArtifact: XAmzTargetSageMakerUpdateArtifactRouter,
  XAmzTargetSageMakerUpdateCodeRepository: XAmzTargetSageMakerUpdateCodeRepositoryRouter,
  XAmzTargetSageMakerUpdateContext: XAmzTargetSageMakerUpdateContextRouter,
  XAmzTargetSageMakerUpdateDeviceFleet: XAmzTargetSageMakerUpdateDeviceFleetRouter,
  XAmzTargetSageMakerUpdateDevices: XAmzTargetSageMakerUpdateDevicesRouter,
  XAmzTargetSageMakerUpdateDomain: XAmzTargetSageMakerUpdateDomainRouter,
  XAmzTargetSageMakerUpdateEndpoint: XAmzTargetSageMakerUpdateEndpointRouter,
  XAmzTargetSageMakerUpdateEndpointWeightsAndCapacities:
    XAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesRouter,
  XAmzTargetSageMakerUpdateExperiment: XAmzTargetSageMakerUpdateExperimentRouter,
  XAmzTargetSageMakerUpdateFeatureGroup: XAmzTargetSageMakerUpdateFeatureGroupRouter,
  XAmzTargetSageMakerUpdateFeatureMetadata: XAmzTargetSageMakerUpdateFeatureMetadataRouter,
  XAmzTargetSageMakerUpdateHub: XAmzTargetSageMakerUpdateHubRouter,
  XAmzTargetSageMakerUpdateImage: XAmzTargetSageMakerUpdateImageRouter,
  XAmzTargetSageMakerUpdateImageVersion: XAmzTargetSageMakerUpdateImageVersionRouter,
  XAmzTargetSageMakerUpdateInferenceExperiment: XAmzTargetSageMakerUpdateInferenceExperimentRouter,
  XAmzTargetSageMakerUpdateModelCard: XAmzTargetSageMakerUpdateModelCardRouter,
  XAmzTargetSageMakerUpdateModelPackage: XAmzTargetSageMakerUpdateModelPackageRouter,
  XAmzTargetSageMakerUpdateMonitoringAlert: XAmzTargetSageMakerUpdateMonitoringAlertRouter,
  XAmzTargetSageMakerUpdateMonitoringSchedule: XAmzTargetSageMakerUpdateMonitoringScheduleRouter,
  XAmzTargetSageMakerUpdateNotebookInstance: XAmzTargetSageMakerUpdateNotebookInstanceRouter,
  XAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig:
    XAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigRouter,
  XAmzTargetSageMakerUpdatePipeline: XAmzTargetSageMakerUpdatePipelineRouter,
  XAmzTargetSageMakerUpdatePipelineExecution: XAmzTargetSageMakerUpdatePipelineExecutionRouter,
  XAmzTargetSageMakerUpdateProject: XAmzTargetSageMakerUpdateProjectRouter,
  XAmzTargetSageMakerUpdateSpace: XAmzTargetSageMakerUpdateSpaceRouter,
  XAmzTargetSageMakerUpdateTrainingJob: XAmzTargetSageMakerUpdateTrainingJobRouter,
  XAmzTargetSageMakerUpdateTrial: XAmzTargetSageMakerUpdateTrialRouter,
  XAmzTargetSageMakerUpdateTrialComponent: XAmzTargetSageMakerUpdateTrialComponentRouter,
  XAmzTargetSageMakerUpdateUserProfile: XAmzTargetSageMakerUpdateUserProfileRouter,
  XAmzTargetSageMakerUpdateWorkforce: XAmzTargetSageMakerUpdateWorkforceRouter,
  XAmzTargetSageMakerUpdateWorkteam: XAmzTargetSageMakerUpdateWorkteamRouter,
})
