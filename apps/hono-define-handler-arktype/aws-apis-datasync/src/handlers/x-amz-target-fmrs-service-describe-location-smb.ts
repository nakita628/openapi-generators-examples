import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationSmbHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationSmbHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationSmb',
  postXAmzTargetFmrsServiceDescribeLocationSmbHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
