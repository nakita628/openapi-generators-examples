import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateWorkforceHandler } from '../routes'

export const xAmzTargetSageMakerUpdateWorkforceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateWorkforce',
  postXAmzTargetSageMakerUpdateWorkforceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
