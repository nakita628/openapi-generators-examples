import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetRateBasedRuleManagedKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRateBasedRuleManagedKeys',
  postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
