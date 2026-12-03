import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709UpdateActionTypeHandler } from '../routes'

export const xAmzTargetCodePipeline20150709UpdateActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
  postXAmzTargetCodePipeline20150709UpdateActionTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
