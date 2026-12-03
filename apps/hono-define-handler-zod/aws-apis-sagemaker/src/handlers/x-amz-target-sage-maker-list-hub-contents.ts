import { Hono } from 'hono'
import { postXAmzTargetSageMakerListHubContentsHandler } from '../routes'

export const xAmzTargetSageMakerListHubContentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubContents',
  postXAmzTargetSageMakerListHubContentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
