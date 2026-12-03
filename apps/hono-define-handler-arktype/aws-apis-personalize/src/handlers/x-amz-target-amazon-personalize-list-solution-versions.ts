import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListSolutionVersionsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListSolutionVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListSolutionVersions',
  postXAmzTargetAmazonPersonalizeListSolutionVersionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
