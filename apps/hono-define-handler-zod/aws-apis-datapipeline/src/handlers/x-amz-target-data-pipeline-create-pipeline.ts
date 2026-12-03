import { Hono } from 'hono'
import { postXAmzTargetDataPipelineCreatePipelineHandler } from '../routes'

export const xAmzTargetDataPipelineCreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.CreatePipeline',
  postXAmzTargetDataPipelineCreatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
