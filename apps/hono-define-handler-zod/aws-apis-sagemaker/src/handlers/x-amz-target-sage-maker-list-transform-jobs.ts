import { Hono } from 'hono'
import { postXAmzTargetSageMakerListTransformJobsHandler } from '../routes'

export const xAmzTargetSageMakerListTransformJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTransformJobs',
  postXAmzTargetSageMakerListTransformJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
