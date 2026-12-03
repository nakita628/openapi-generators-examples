import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
  postXAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
