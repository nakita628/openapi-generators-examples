import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelQualityJobDefinitionsHandler } from '../routes'

export const xAmzTargetSageMakerListModelQualityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
  postXAmzTargetSageMakerListModelQualityJobDefinitionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
