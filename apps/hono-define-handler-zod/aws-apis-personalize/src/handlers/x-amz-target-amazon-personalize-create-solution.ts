import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateSolutionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateSolutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateSolution',
  postXAmzTargetAmazonPersonalizeCreateSolutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
