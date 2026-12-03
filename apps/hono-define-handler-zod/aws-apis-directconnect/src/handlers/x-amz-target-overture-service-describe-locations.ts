import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeLocationsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeLocationsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeLocations',
  postXAmzTargetOvertureServiceDescribeLocationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
