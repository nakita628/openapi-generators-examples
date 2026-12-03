import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateTransformJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateTransformJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateTransformJob',
  postXAmzTargetSageMakerCreateTransformJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
