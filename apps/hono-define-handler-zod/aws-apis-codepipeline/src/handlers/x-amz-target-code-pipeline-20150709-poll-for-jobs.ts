import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PollForJobsHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PollForJobsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PollForJobs',
  postXAmzTargetCodePipeline20150709PollForJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
