import { Hono } from 'hono'
import { postXAmzTargetDataPipelineRemoveTagsHandler } from '../routes'

export const xAmzTargetDataPipelineRemoveTagsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.RemoveTags',
  postXAmzTargetDataPipelineRemoveTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
