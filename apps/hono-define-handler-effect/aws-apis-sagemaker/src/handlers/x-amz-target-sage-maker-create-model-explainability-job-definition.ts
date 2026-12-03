import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
  postXAmzTargetSageMakerCreateModelExplainabilityJobDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
