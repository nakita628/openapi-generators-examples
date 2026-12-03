import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateSolutionVersionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateSolutionVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateSolutionVersion',
  postXAmzTargetAmazonPersonalizeCreateSolutionVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
