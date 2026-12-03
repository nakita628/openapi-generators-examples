import { Elysia, t } from 'elysia'
import {
  CreateEdgeDeploymentStageRequestSchema,
  DeploymentStageSchema,
  DeploymentStagesSchema,
  DeviceNameSchema,
  DeviceNamesSchema,
  DeviceSelectionConfigSchema,
  DeviceSubsetTypeSchema,
  EdgeDeploymentConfigSchema,
  EntityNameSchema,
  FailureHandlingPolicySchema,
  PercentageSchema,
  ResourceLimitExceededSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateedgedeploymentstageModel } from './model'

export const xAmzTargetSagemakerCreateedgedeploymentstage = new Elysia()
  .model({
    CreateEdgeDeploymentStageRequest: CreateEdgeDeploymentStageRequestSchema,
    DeploymentStage: DeploymentStageSchema,
    DeploymentStages: DeploymentStagesSchema,
    DeviceName: DeviceNameSchema,
    DeviceNames: DeviceNamesSchema,
    DeviceSelectionConfig: DeviceSelectionConfigSchema,
    DeviceSubsetType: DeviceSubsetTypeSchema,
    EdgeDeploymentConfig: EdgeDeploymentConfigSchema,
    EntityName: EntityNameSchema,
    FailureHandlingPolicy: FailureHandlingPolicySchema,
    Percentage: PercentageSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateedgedeploymentstageModel.CreateEdgeDeploymentStageHeaders,
    body: 'CreateEdgeDeploymentStageRequest',
    response: { 200: t.Void(), 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description: 'Creates a new stage in an existing edge deployment plan.',
      operationId: 'CreateEdgeDeploymentStage',
    },
  })
