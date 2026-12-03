import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMRemoveTagsFromResourceHandler } from '../routes'

export const xAmzTargetAmazonSsmRemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
  postXAmzTargetAmazonSSMRemoveTagsFromResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
