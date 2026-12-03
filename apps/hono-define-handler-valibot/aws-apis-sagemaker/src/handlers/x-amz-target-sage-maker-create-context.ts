import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateContextHandler } from '../routes'

export const xAmzTargetSageMakerCreateContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateContext',
  postXAmzTargetSageMakerCreateContextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
