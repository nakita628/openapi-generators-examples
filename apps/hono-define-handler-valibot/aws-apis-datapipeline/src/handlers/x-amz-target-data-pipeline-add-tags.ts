import { Hono } from 'hono'
import { postXAmzTargetDataPipelineAddTagsHandler } from '../routes'

export const xAmzTargetDataPipelineAddTagsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.AddTags',
  postXAmzTargetDataPipelineAddTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
