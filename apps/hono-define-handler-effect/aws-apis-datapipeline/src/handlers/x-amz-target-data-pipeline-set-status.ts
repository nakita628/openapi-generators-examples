import { Hono } from 'hono'
import { postXAmzTargetDataPipelineSetStatusHandler } from '../routes'

export const xAmzTargetDataPipelineSetStatusHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.SetStatus',
  postXAmzTargetDataPipelineSetStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
