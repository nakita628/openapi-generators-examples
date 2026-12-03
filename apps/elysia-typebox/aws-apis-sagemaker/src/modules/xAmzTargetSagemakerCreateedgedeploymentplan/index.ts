import { Elysia } from 'elysia'
import {
  CreateEdgeDeploymentPlanRequestSchema,
  CreateEdgeDeploymentPlanResponseSchema,
  DeploymentStageSchema,
  DeploymentStagesSchema,
  DeviceNameSchema,
  DeviceNamesSchema,
  DeviceSelectionConfigSchema,
  DeviceSubsetTypeSchema,
  EdgeDeploymentConfigSchema,
  EdgeDeploymentModelConfigSchema,
  EdgeDeploymentModelConfigsSchema,
  EdgeDeploymentPlanArnSchema,
  EntityNameSchema,
  FailureHandlingPolicySchema,
  PercentageSchema,
  ResourceLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateedgedeploymentplanModel } from './model'

export const xAmzTargetSagemakerCreateedgedeploymentplan = new Elysia()
  .model({
    CreateEdgeDeploymentPlanRequest: CreateEdgeDeploymentPlanRequestSchema,
    CreateEdgeDeploymentPlanResponse: CreateEdgeDeploymentPlanResponseSchema,
    DeploymentStage: DeploymentStageSchema,
    DeploymentStages: DeploymentStagesSchema,
    DeviceName: DeviceNameSchema,
    DeviceNames: DeviceNamesSchema,
    DeviceSelectionConfig: DeviceSelectionConfigSchema,
    DeviceSubsetType: DeviceSubsetTypeSchema,
    EdgeDeploymentConfig: EdgeDeploymentConfigSchema,
    EdgeDeploymentModelConfig: EdgeDeploymentModelConfigSchema,
    EdgeDeploymentModelConfigs: EdgeDeploymentModelConfigsSchema,
    EdgeDeploymentPlanArn: EdgeDeploymentPlanArnSchema,
    EntityName: EntityNameSchema,
    FailureHandlingPolicy: FailureHandlingPolicySchema,
    Percentage: PercentageSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateedgedeploymentplanModel.CreateEdgeDeploymentPlanHeaders,
    body: 'CreateEdgeDeploymentPlanRequest',
    response: { 200: 'CreateEdgeDeploymentPlanResponse', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices.',
      operationId: 'CreateEdgeDeploymentPlan',
    },
  })
