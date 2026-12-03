import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceDescribeImagesHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceDescribeImagesHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeImages',
  postXAmzTargetSpencerFrontendServiceDescribeImagesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
