import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteImageHandler } from '../routes'

export const xAmzTargetSageMakerDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteImage',
  postXAmzTargetSageMakerDeleteImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
