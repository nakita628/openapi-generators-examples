import { Hono } from 'hono'
import { postXAmzTargetDataPipelineDeletePipelineHandler } from '../routes'

export const xAmzTargetDataPipelineDeletePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.DeletePipeline',
  postXAmzTargetDataPipelineDeletePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
