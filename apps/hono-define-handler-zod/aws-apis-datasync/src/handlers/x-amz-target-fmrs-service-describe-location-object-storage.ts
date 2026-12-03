import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationObjectStorageHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationObjectStorageHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
  postXAmzTargetFmrsServiceDescribeLocationObjectStorageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
