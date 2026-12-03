import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateWorkforceHandler } from '../routes'

export const xAmzTargetSageMakerCreateWorkforceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateWorkforce',
  postXAmzTargetSageMakerCreateWorkforceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
