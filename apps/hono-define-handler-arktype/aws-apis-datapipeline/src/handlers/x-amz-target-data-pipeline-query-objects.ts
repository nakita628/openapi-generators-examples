import { Hono } from 'hono'
import { postXAmzTargetDataPipelineQueryObjectsHandler } from '../routes'

export const xAmzTargetDataPipelineQueryObjectsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.QueryObjects',
  postXAmzTargetDataPipelineQueryObjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
