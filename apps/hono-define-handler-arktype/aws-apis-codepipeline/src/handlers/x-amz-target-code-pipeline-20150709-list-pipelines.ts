import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709ListPipelinesHandler } from '../routes'

export const xAmzTargetCodePipeline20150709ListPipelinesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListPipelines',
  postXAmzTargetCodePipeline20150709ListPipelinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
