import { Hono } from 'hono'
import { postXAmzTargetSageMakerListAppsHandler } from '../routes'

export const xAmzTargetSageMakerListAppsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListApps',
  postXAmzTargetSageMakerListAppsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
