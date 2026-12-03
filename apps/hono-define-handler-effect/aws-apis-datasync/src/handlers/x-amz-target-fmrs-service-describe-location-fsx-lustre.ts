import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationFsxLustreHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationFsxLustreHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
  postXAmzTargetFmrsServiceDescribeLocationFsxLustreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
