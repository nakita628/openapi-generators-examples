import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeVpcPeeringAuthorizationsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations',
  postXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
