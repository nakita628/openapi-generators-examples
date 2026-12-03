import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMAddTagsToResourceHandler } from '../routes'

export const xAmzTargetAmazonSsmAddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.AddTagsToResource',
  postXAmzTargetAmazonSSMAddTagsToResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
