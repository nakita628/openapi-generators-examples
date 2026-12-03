import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetAttributesHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetAttributesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetAttributes',
  postXAmzTargetGameLiftDescribeFleetAttributesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
