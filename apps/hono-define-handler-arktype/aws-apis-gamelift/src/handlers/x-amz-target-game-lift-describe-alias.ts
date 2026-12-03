import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeAliasHandler } from '../routes'

export const xAmzTargetGameLiftDescribeAliasHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeAlias',
  postXAmzTargetGameLiftDescribeAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
