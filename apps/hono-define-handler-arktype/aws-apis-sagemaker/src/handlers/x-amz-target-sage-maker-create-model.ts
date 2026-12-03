import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModel',
  postXAmzTargetSageMakerCreateModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
