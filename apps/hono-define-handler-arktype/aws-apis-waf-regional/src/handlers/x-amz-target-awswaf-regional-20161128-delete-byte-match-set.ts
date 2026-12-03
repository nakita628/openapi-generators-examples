import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteByteMatchSet',
  postXAmzTargetAWSWAFRegional20161128DeleteByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
