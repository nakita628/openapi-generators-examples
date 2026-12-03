import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelBiasJobDefinitionsHandler } from '../routes'

export const xAmzTargetSageMakerListModelBiasJobDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
  postXAmzTargetSageMakerListModelBiasJobDefinitionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
