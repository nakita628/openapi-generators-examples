import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteSolutionHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteSolutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteSolution',
  postXAmzTargetAmazonPersonalizeDeleteSolutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
