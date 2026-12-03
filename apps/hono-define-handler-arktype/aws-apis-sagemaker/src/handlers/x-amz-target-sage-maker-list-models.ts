import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelsHandler } from '../routes'

export const xAmzTargetSageMakerListModelsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModels',
  postXAmzTargetSageMakerListModelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
