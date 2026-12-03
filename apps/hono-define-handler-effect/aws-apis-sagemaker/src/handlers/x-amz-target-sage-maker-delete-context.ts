import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteContextHandler } from '../routes'

export const xAmzTargetSageMakerDeleteContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteContext',
  postXAmzTargetSageMakerDeleteContextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
