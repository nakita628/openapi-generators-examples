import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetByteMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetByteMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetByteMatchSet',
  postXAmzTargetAWSWAFRegional20161128GetByteMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
