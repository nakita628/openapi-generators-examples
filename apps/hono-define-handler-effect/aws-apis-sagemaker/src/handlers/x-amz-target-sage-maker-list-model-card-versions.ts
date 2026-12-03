import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelCardVersionsHandler } from '../routes'

export const xAmzTargetSageMakerListModelCardVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCardVersions',
  postXAmzTargetSageMakerListModelCardVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
