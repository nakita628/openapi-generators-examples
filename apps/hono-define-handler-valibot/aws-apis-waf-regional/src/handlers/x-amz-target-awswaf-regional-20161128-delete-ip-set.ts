import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteIPSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteIPSet',
  postXAmzTargetAWSWAFRegional20161128DeleteIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
