import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateImageHandler } from '../routes'

export const xAmzTargetSageMakerUpdateImageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateImage',
  postXAmzTargetSageMakerUpdateImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
