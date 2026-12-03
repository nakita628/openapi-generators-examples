import { Hono } from 'hono'
import { postXAmzTargetDataPipelineDeactivatePipelineHandler } from '../routes'

export const xAmzTargetDataPipelineDeactivatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.DeactivatePipeline',
  postXAmzTargetDataPipelineDeactivatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
