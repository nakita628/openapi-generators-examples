import { Hono } from 'hono'
import { postXAmzTargetSageMakerListProcessingJobsHandler } from '../routes'

export const xAmzTargetSageMakerListProcessingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListProcessingJobs',
  postXAmzTargetSageMakerListProcessingJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
