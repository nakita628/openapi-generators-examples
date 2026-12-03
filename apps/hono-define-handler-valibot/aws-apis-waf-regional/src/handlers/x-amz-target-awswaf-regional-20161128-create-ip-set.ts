import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateIPSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateIPSet',
  postXAmzTargetAWSWAFRegional20161128CreateIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
