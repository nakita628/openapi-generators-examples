import { Hono } from 'hono'
import { postXAmzTargetSageMakerListHubsHandler } from '../routes'

export const xAmzTargetSageMakerListHubsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubs',
  postXAmzTargetSageMakerListHubsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
