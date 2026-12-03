import { Hono } from 'hono'
import { postXAmzTargetSageMakerListTrainingJobsHandler } from '../routes'

export const xAmzTargetSageMakerListTrainingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTrainingJobs',
  postXAmzTargetSageMakerListTrainingJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
