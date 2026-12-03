import { Hono } from 'hono'
import { postXAmzTargetSageMakerListAutoMLJobsHandler } from '../routes'

export const xAmzTargetSageMakerListAutoMlJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAutoMLJobs',
  postXAmzTargetSageMakerListAutoMLJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
