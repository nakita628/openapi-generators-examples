import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelCardHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelCard',
  postXAmzTargetSageMakerCreateModelCardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
