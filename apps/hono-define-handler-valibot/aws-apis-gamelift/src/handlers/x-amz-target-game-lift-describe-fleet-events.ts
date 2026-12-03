import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetEventsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetEventsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetEvents',
  postXAmzTargetGameLiftDescribeFleetEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
