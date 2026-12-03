import { Hono } from 'hono'
import { postXAmzTargetSageMakerListEdgePackagingJobsHandler } from '../routes'

export const xAmzTargetSageMakerListEdgePackagingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
  postXAmzTargetSageMakerListEdgePackagingJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
