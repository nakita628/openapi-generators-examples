import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetIPSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetIPSet',
  postXAmzTargetAWSWAFRegional20161128GetIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
