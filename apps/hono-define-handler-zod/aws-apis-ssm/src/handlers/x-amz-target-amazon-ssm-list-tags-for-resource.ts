import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonSsmListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
  postXAmzTargetAmazonSSMListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
