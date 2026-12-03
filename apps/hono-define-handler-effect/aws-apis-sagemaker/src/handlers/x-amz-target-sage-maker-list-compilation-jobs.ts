import { Hono } from 'hono'
import { postXAmzTargetSageMakerListCompilationJobsHandler } from '../routes'

export const xAmzTargetSageMakerListCompilationJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCompilationJobs',
  postXAmzTargetSageMakerListCompilationJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
