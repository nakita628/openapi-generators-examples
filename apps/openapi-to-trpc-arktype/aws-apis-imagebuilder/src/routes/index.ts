import { initTRPC } from '@trpc/server'
import { CancelImageCreationRouter } from './cancel-image-creation'
import { CreateComponentRouter } from './create-component'
import { CreateContainerRecipeRouter } from './create-container-recipe'
import { CreateDistributionConfigurationRouter } from './create-distribution-configuration'
import { CreateImageRouter } from './create-image'
import { CreateImagePipelineRouter } from './create-image-pipeline'
import { CreateImageRecipeRouter } from './create-image-recipe'
import { CreateInfrastructureConfigurationRouter } from './create-infrastructure-configuration'
import { DeleteComponentComponentBuildVersionArnRouter } from './delete-component-component-build-version-arn'
import { DeleteContainerRecipeContainerRecipeArnRouter } from './delete-container-recipe-container-recipe-arn'
import { DeleteDistributionConfigurationDistributionConfigurationArnRouter } from './delete-distribution-configuration-distribution-configuration-arn'
import { DeleteImageImageBuildVersionArnRouter } from './delete-image-image-build-version-arn'
import { DeleteImagePipelineImagePipelineArnRouter } from './delete-image-pipeline-image-pipeline-arn'
import { DeleteImageRecipeImageRecipeArnRouter } from './delete-image-recipe-image-recipe-arn'
import { DeleteInfrastructureConfigurationInfrastructureConfigurationArnRouter } from './delete-infrastructure-configuration-infrastructure-configuration-arn'
import { GetComponentComponentBuildVersionArnRouter } from './get-component-component-build-version-arn'
import { GetComponentPolicyComponentArnRouter } from './get-component-policy-component-arn'
import { GetContainerRecipeContainerRecipeArnRouter } from './get-container-recipe-container-recipe-arn'
import { GetContainerRecipePolicyContainerRecipeArnRouter } from './get-container-recipe-policy-container-recipe-arn'
import { GetDistributionConfigurationDistributionConfigurationArnRouter } from './get-distribution-configuration-distribution-configuration-arn'
import { GetImageImageBuildVersionArnRouter } from './get-image-image-build-version-arn'
import { GetImagePipelineImagePipelineArnRouter } from './get-image-pipeline-image-pipeline-arn'
import { GetImagePolicyImageArnRouter } from './get-image-policy-image-arn'
import { GetImageRecipeImageRecipeArnRouter } from './get-image-recipe-image-recipe-arn'
import { GetImageRecipePolicyImageRecipeArnRouter } from './get-image-recipe-policy-image-recipe-arn'
import { GetInfrastructureConfigurationInfrastructureConfigurationArnRouter } from './get-infrastructure-configuration-infrastructure-configuration-arn'
import { GetWorkflowExecutionWorkflowExecutionIdRouter } from './get-workflow-execution-workflow-execution-id'
import { GetWorkflowStepExecutionStepExecutionIdRouter } from './get-workflow-step-execution-step-execution-id'
import { ImportComponentRouter } from './import-component'
import { ImportVmImageRouter } from './import-vm-image'
import { ListComponentBuildVersionsRouter } from './list-component-build-versions'
import { ListComponentsRouter } from './list-components'
import { ListContainerRecipesRouter } from './list-container-recipes'
import { ListDistributionConfigurationsRouter } from './list-distribution-configurations'
import { ListImageBuildVersionsRouter } from './list-image-build-versions'
import { ListImagePackagesRouter } from './list-image-packages'
import { ListImagePipelineImagesRouter } from './list-image-pipeline-images'
import { ListImagePipelinesRouter } from './list-image-pipelines'
import { ListImageRecipesRouter } from './list-image-recipes'
import { ListImageScanFindingAggregationsRouter } from './list-image-scan-finding-aggregations'
import { ListImageScanFindingsRouter } from './list-image-scan-findings'
import { ListImagesRouter } from './list-images'
import { ListInfrastructureConfigurationsRouter } from './list-infrastructure-configurations'
import { tagsRouter } from './tags'
import { ListWorkflowExecutionsRouter } from './list-workflow-executions'
import { ListWorkflowStepExecutionsRouter } from './list-workflow-step-executions'
import { PutComponentPolicyRouter } from './put-component-policy'
import { PutContainerRecipePolicyRouter } from './put-container-recipe-policy'
import { PutImagePolicyRouter } from './put-image-policy'
import { PutImageRecipePolicyRouter } from './put-image-recipe-policy'
import { StartImagePipelineExecutionRouter } from './start-image-pipeline-execution'
import { UpdateDistributionConfigurationRouter } from './update-distribution-configuration'
import { UpdateImagePipelineRouter } from './update-image-pipeline'
import { UpdateInfrastructureConfigurationRouter } from './update-infrastructure-configuration'

const t = initTRPC.create()

export const appRouter = t.router({
  CancelImageCreation: CancelImageCreationRouter,
  CreateComponent: CreateComponentRouter,
  CreateContainerRecipe: CreateContainerRecipeRouter,
  CreateDistributionConfiguration: CreateDistributionConfigurationRouter,
  CreateImage: CreateImageRouter,
  CreateImagePipeline: CreateImagePipelineRouter,
  CreateImageRecipe: CreateImageRecipeRouter,
  CreateInfrastructureConfiguration: CreateInfrastructureConfigurationRouter,
  DeleteComponentComponentBuildVersionArn: DeleteComponentComponentBuildVersionArnRouter,
  DeleteContainerRecipeContainerRecipeArn: DeleteContainerRecipeContainerRecipeArnRouter,
  DeleteDistributionConfigurationDistributionConfigurationArn:
    DeleteDistributionConfigurationDistributionConfigurationArnRouter,
  DeleteImageImageBuildVersionArn: DeleteImageImageBuildVersionArnRouter,
  DeleteImagePipelineImagePipelineArn: DeleteImagePipelineImagePipelineArnRouter,
  DeleteImageRecipeImageRecipeArn: DeleteImageRecipeImageRecipeArnRouter,
  DeleteInfrastructureConfigurationInfrastructureConfigurationArn:
    DeleteInfrastructureConfigurationInfrastructureConfigurationArnRouter,
  GetComponentComponentBuildVersionArn: GetComponentComponentBuildVersionArnRouter,
  GetComponentPolicyComponentArn: GetComponentPolicyComponentArnRouter,
  GetContainerRecipeContainerRecipeArn: GetContainerRecipeContainerRecipeArnRouter,
  GetContainerRecipePolicyContainerRecipeArn: GetContainerRecipePolicyContainerRecipeArnRouter,
  GetDistributionConfigurationDistributionConfigurationArn:
    GetDistributionConfigurationDistributionConfigurationArnRouter,
  GetImageImageBuildVersionArn: GetImageImageBuildVersionArnRouter,
  GetImagePipelineImagePipelineArn: GetImagePipelineImagePipelineArnRouter,
  GetImagePolicyImageArn: GetImagePolicyImageArnRouter,
  GetImageRecipeImageRecipeArn: GetImageRecipeImageRecipeArnRouter,
  GetImageRecipePolicyImageRecipeArn: GetImageRecipePolicyImageRecipeArnRouter,
  GetInfrastructureConfigurationInfrastructureConfigurationArn:
    GetInfrastructureConfigurationInfrastructureConfigurationArnRouter,
  GetWorkflowExecutionWorkflowExecutionId: GetWorkflowExecutionWorkflowExecutionIdRouter,
  GetWorkflowStepExecutionStepExecutionId: GetWorkflowStepExecutionStepExecutionIdRouter,
  ImportComponent: ImportComponentRouter,
  ImportVmImage: ImportVmImageRouter,
  ListComponentBuildVersions: ListComponentBuildVersionsRouter,
  ListComponents: ListComponentsRouter,
  ListContainerRecipes: ListContainerRecipesRouter,
  ListDistributionConfigurations: ListDistributionConfigurationsRouter,
  ListImageBuildVersions: ListImageBuildVersionsRouter,
  ListImagePackages: ListImagePackagesRouter,
  ListImagePipelineImages: ListImagePipelineImagesRouter,
  ListImagePipelines: ListImagePipelinesRouter,
  ListImageRecipes: ListImageRecipesRouter,
  ListImageScanFindingAggregations: ListImageScanFindingAggregationsRouter,
  ListImageScanFindings: ListImageScanFindingsRouter,
  ListImages: ListImagesRouter,
  ListInfrastructureConfigurations: ListInfrastructureConfigurationsRouter,
  tags: tagsRouter,
  ListWorkflowExecutions: ListWorkflowExecutionsRouter,
  ListWorkflowStepExecutions: ListWorkflowStepExecutionsRouter,
  PutComponentPolicy: PutComponentPolicyRouter,
  PutContainerRecipePolicy: PutContainerRecipePolicyRouter,
  PutImagePolicy: PutImagePolicyRouter,
  PutImageRecipePolicy: PutImageRecipePolicyRouter,
  StartImagePipelineExecution: StartImagePipelineExecutionRouter,
  UpdateDistributionConfiguration: UpdateDistributionConfigurationRouter,
  UpdateImagePipeline: UpdateImagePipelineRouter,
  UpdateInfrastructureConfiguration: UpdateInfrastructureConfigurationRouter,
})
