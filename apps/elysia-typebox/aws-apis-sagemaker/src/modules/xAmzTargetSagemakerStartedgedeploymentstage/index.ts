import { Elysia, t } from 'elysia'
import { EntityNameSchema, StartEdgeDeploymentStageRequestSchema } from '../../components/schemas'
import { XAmzTargetSagemakerStartedgedeploymentstageModel } from './model'

export const xAmzTargetSagemakerStartedgedeploymentstage = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    StartEdgeDeploymentStageRequest: StartEdgeDeploymentStageRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStartedgedeploymentstageModel.StartEdgeDeploymentStageHeaders,
    body: 'StartEdgeDeploymentStageRequest',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Starts a stage in an edge deployment plan.',
      operationId: 'StartEdgeDeploymentStage',
    },
  })
