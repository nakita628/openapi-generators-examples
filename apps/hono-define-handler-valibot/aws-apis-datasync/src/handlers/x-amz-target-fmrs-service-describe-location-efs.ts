import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationEfsHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationEfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationEfs',
  postXAmzTargetFmrsServiceDescribeLocationEfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
