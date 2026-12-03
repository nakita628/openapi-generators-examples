import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709EnableStageTransitionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709EnableStageTransitionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
  postXAmzTargetCodePipeline20150709EnableStageTransitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
