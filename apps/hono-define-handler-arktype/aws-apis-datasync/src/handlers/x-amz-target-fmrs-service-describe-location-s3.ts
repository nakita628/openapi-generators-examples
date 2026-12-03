import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationS3Handler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationS3Handler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationS3',
  postXAmzTargetFmrsServiceDescribeLocationS3Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
