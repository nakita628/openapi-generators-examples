import { Hono } from 'hono'
import { postXAmzTargetDataPipelinePollForTaskHandler } from '../routes'

export const xAmzTargetDataPipelinePollForTaskHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.PollForTask',
  postXAmzTargetDataPipelinePollForTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
