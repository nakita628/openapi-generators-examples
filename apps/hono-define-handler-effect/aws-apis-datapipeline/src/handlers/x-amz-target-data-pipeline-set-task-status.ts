import { Hono } from 'hono'
import { postXAmzTargetDataPipelineSetTaskStatusHandler } from '../routes'

export const xAmzTargetDataPipelineSetTaskStatusHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.SetTaskStatus',
  postXAmzTargetDataPipelineSetTaskStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
