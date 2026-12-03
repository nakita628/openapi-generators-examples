import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationNfsHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
  postXAmzTargetFmrsServiceDescribeLocationNfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
