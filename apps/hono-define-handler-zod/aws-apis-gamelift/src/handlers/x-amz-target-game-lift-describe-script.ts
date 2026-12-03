import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeScriptHandler } from '../routes'

export const xAmzTargetGameLiftDescribeScriptHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeScript',
  postXAmzTargetGameLiftDescribeScriptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
