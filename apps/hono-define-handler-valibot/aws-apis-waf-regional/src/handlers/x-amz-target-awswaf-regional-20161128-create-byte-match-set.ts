import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateByteMatchSet',
  postXAmzTargetAWSWAFRegional20161128CreateByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
