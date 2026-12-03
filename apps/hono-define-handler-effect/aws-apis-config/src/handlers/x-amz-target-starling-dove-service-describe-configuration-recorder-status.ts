import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
    postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
