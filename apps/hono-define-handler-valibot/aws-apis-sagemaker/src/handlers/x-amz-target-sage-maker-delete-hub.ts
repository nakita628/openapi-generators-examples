import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteHubHandler } from '../routes'

export const xAmzTargetSageMakerDeleteHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHub',
  postXAmzTargetSageMakerDeleteHubHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
