import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelExplainabilityJobDefinitionsHandler } from '../routes'

export const xAmzTargetSageMakerListModelExplainabilityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
  postXAmzTargetSageMakerListModelExplainabilityJobDefinitionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
