import { Hono } from 'hono'
import { postXAmzTargetSageMakerListDataQualityJobDefinitionsHandler } from '../routes'

export const xAmzTargetSageMakerListDataQualityJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
  postXAmzTargetSageMakerListDataQualityJobDefinitionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
