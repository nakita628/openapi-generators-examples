import { Hono } from 'hono'
import { postXAmzTargetSageMakerListWorkforcesHandler } from '../routes'

export const xAmzTargetSageMakerListWorkforcesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListWorkforces',
  postXAmzTargetSageMakerListWorkforcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
