import { Hono } from 'hono'
import { postXAmzTargetSageMakerListLabelingJobsHandler } from '../routes'

export const xAmzTargetSageMakerListLabelingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLabelingJobs',
  postXAmzTargetSageMakerListLabelingJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
