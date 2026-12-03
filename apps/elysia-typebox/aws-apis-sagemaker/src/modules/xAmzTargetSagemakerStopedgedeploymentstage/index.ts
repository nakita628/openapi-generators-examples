import { Elysia, t } from 'elysia'
import { EntityNameSchema, StopEdgeDeploymentStageRequestSchema } from '../../components/schemas'
import { XAmzTargetSagemakerStopedgedeploymentstageModel } from './model'

export const xAmzTargetSagemakerStopedgedeploymentstage = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    StopEdgeDeploymentStageRequest: StopEdgeDeploymentStageRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopedgedeploymentstageModel.StopEdgeDeploymentStageHeaders,
    body: 'StopEdgeDeploymentStageRequest',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Stops a stage in an edge deployment plan.',
      operationId: 'StopEdgeDeploymentStage',
    },
  })
