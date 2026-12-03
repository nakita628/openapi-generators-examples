import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709GetActionTypeHandler } from '../routes'

export const xAmzTargetCodePipeline20150709GetActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetActionType',
  postXAmzTargetCodePipeline20150709GetActionTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
