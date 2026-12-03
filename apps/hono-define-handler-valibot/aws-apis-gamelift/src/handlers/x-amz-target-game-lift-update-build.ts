import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateBuildHandler } from '../routes'

export const xAmzTargetGameLiftUpdateBuildHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateBuild',
  postXAmzTargetGameLiftUpdateBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
