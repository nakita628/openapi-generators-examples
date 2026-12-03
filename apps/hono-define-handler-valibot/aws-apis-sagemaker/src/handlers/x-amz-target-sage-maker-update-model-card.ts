import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateModelCardHandler } from '../routes'

export const xAmzTargetSageMakerUpdateModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateModelCard',
  postXAmzTargetSageMakerUpdateModelCardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
