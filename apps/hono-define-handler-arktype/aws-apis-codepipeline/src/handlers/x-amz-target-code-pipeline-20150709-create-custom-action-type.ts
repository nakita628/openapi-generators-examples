import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709CreateCustomActionTypeHandler } from '../routes'

export const xAmzTargetCodePipeline20150709CreateCustomActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType',
  postXAmzTargetCodePipeline20150709CreateCustomActionTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
