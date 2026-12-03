import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709DeleteCustomActionTypeHandler } from '../routes'

export const xAmzTargetCodePipeline20150709DeleteCustomActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType',
  postXAmzTargetCodePipeline20150709DeleteCustomActionTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
