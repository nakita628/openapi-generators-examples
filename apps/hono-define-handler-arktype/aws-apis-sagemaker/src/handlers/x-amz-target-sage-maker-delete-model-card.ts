import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelCardHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelCard',
  postXAmzTargetSageMakerDeleteModelCardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
