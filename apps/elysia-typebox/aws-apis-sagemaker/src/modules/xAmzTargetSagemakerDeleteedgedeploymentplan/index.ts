import { Elysia, t } from 'elysia'
import {
  DeleteEdgeDeploymentPlanRequestSchema,
  EntityNameSchema,
  ResourceInUseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteedgedeploymentplanModel } from './model'

export const xAmzTargetSagemakerDeleteedgedeploymentplan = new Elysia()
  .model({
    DeleteEdgeDeploymentPlanRequest: DeleteEdgeDeploymentPlanRequestSchema,
    EntityName: EntityNameSchema,
    ResourceInUse: ResourceInUseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteedgedeploymentplanModel.DeleteEdgeDeploymentPlanHeaders,
    body: 'DeleteEdgeDeploymentPlanRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse' },
    detail: {
      tags: [],
      description:
        'Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan.',
      operationId: 'DeleteEdgeDeploymentPlan',
    },
  })
