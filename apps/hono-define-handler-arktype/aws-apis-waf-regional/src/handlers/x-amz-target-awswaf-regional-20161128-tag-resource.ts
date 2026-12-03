import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128TagResourceHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.TagResource',
  postXAmzTargetAWSWAFRegional20161128TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
