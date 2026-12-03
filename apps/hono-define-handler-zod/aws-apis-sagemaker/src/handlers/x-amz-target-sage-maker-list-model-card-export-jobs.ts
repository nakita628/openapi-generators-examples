import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelCardExportJobsHandler } from '../routes'

export const xAmzTargetSageMakerListModelCardExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
  postXAmzTargetSageMakerListModelCardExportJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
