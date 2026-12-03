import { Hono } from 'hono'
import { postXAmzTargetSageMakerListHubContentVersionsHandler } from '../routes'

export const xAmzTargetSageMakerListHubContentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubContentVersions',
  postXAmzTargetSageMakerListHubContentVersionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
