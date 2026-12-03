import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeTagsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeTags',
  postXAmzTargetOvertureServiceDescribeTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
