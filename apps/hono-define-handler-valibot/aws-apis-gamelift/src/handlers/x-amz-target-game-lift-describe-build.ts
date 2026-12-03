import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeBuildHandler } from '../routes'

export const xAmzTargetGameLiftDescribeBuildHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeBuild',
  postXAmzTargetGameLiftDescribeBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
