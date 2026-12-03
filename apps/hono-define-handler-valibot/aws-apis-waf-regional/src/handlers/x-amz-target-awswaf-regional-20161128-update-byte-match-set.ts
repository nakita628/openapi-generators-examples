import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateByteMatchSet',
  postXAmzTargetAWSWAFRegional20161128UpdateByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
