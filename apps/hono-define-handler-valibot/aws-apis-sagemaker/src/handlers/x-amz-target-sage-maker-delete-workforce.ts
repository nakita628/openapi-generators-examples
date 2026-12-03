import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteWorkforceHandler } from '../routes'

export const xAmzTargetSageMakerDeleteWorkforceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteWorkforce',
  postXAmzTargetSageMakerDeleteWorkforceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
