import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
  postXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
