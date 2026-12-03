import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteFlowDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteFlowDefinition',
  postXAmzTargetSageMakerDeleteFlowDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
