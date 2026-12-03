import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationFsxOpenZfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
  postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
