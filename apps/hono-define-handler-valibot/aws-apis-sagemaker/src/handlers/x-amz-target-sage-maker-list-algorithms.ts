import { Hono } from 'hono'
import { postXAmzTargetSageMakerListAlgorithmsHandler } from '../routes'

export const xAmzTargetSageMakerListAlgorithmsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAlgorithms',
  postXAmzTargetSageMakerListAlgorithmsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
