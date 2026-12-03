import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateHubHandler } from '../routes'

export const xAmzTargetSageMakerUpdateHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateHub',
  postXAmzTargetSageMakerUpdateHubHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
