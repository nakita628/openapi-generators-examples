import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateBuildHandler } from '../routes'

export const xAmzTargetGameLiftCreateBuildHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateBuild',
  postXAmzTargetGameLiftCreateBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
