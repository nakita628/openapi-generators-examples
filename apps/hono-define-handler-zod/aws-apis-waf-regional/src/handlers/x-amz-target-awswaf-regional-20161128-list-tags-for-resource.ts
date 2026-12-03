import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListTagsForResource',
  postXAmzTargetAWSWAFRegional20161128ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
