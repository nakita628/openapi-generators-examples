import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs',
  postXAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
