import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateFlowDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerCreateFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateFlowDefinition',
  postXAmzTargetSageMakerCreateFlowDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
