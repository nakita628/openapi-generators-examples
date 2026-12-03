import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteBuildHandler } from '../routes'

export const xAmzTargetGameLiftDeleteBuildHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteBuild',
  postXAmzTargetGameLiftDeleteBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
