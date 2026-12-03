import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationHdfsHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
  postXAmzTargetFmrsServiceDescribeLocationHdfsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
