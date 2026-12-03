import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709ListPipelineExecutionsHandler } from '../routes'

export const xAmzTargetCodePipeline20150709ListPipelineExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions',
  postXAmzTargetCodePipeline20150709ListPipelineExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
