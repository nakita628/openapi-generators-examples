import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteAppHandler } from '../routes'

export const xAmzTargetSageMakerDeleteAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteApp',
  postXAmzTargetSageMakerDeleteAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
