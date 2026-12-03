import { Hono } from 'hono'
import { postXAmzTargetSageMakerListFlowDefinitionsHandler } from '../routes'

export const xAmzTargetSageMakerListFlowDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
  postXAmzTargetSageMakerListFlowDefinitionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
