import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceDescribeImageTagsHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceDescribeImageTagsHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
  postXAmzTargetSpencerFrontendServiceDescribeImageTagsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
