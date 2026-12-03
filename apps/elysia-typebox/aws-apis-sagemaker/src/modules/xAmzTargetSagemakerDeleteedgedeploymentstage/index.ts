import { Elysia, t } from 'elysia'
import {
  DeleteEdgeDeploymentStageRequestSchema,
  EntityNameSchema,
  ResourceInUseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteedgedeploymentstageModel } from './model'

export const xAmzTargetSagemakerDeleteedgedeploymentstage = new Elysia()
  .model({
    DeleteEdgeDeploymentStageRequest: DeleteEdgeDeploymentStageRequestSchema,
    EntityName: EntityNameSchema,
    ResourceInUse: ResourceInUseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteedgedeploymentstageModel.DeleteEdgeDeploymentStageHeaders,
    body: 'DeleteEdgeDeploymentStageRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse' },
    detail: {
      tags: [],
      description:
        'Delete a stage in an edge deployment plan if (and only if) the stage is inactive.',
      operationId: 'DeleteEdgeDeploymentStage',
    },
  })
