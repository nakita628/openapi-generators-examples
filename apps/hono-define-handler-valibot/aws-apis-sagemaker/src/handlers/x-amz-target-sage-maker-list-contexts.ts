import { Hono } from 'hono'
import { postXAmzTargetSageMakerListContextsHandler } from '../routes'

export const xAmzTargetSageMakerListContextsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListContexts',
  postXAmzTargetSageMakerListContextsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
