import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetChangeTokenHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetChangeTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetChangeToken',
  postXAmzTargetAWSWAFRegional20161128GetChangeTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
