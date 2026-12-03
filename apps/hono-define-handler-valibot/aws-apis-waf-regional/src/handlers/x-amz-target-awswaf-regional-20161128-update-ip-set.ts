import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateIPSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateIPSet',
  postXAmzTargetAWSWAFRegional20161128UpdateIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
