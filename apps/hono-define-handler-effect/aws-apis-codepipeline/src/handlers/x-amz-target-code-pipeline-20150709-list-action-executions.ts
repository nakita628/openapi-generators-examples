import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709ListActionExecutionsHandler } from '../routes'

export const xAmzTargetCodePipeline20150709ListActionExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
  postXAmzTargetCodePipeline20150709ListActionExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
