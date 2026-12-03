import { Hono } from 'hono'
import { postXAmzTargetDataPipelineListPipelinesHandler } from '../routes'

export const xAmzTargetDataPipelineListPipelinesHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ListPipelines',
  postXAmzTargetDataPipelineListPipelinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
