import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UntagResourceHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UntagResource',
  postXAmzTargetAWSWAFRegional20161128UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
