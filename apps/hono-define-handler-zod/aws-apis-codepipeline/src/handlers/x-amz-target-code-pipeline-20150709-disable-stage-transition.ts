import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709DisableStageTransitionHandler } from '../routes'

export const xAmzTargetCodePipeline20150709DisableStageTransitionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
  postXAmzTargetCodePipeline20150709DisableStageTransitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
