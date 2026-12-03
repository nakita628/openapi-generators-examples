import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetChangeTokenStatusHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetChangeTokenStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetChangeTokenStatus',
  postXAmzTargetAWSWAFRegional20161128GetChangeTokenStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
