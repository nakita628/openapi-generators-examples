import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateContextHandler } from '../routes'

export const xAmzTargetSageMakerUpdateContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateContext',
  postXAmzTargetSageMakerUpdateContextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
