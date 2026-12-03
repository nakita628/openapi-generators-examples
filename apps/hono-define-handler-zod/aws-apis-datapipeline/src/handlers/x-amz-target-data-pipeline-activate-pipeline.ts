import { Hono } from 'hono'
import { postXAmzTargetDataPipelineActivatePipelineHandler } from '../routes'

export const xAmzTargetDataPipelineActivatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ActivatePipeline',
  postXAmzTargetDataPipelineActivatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
