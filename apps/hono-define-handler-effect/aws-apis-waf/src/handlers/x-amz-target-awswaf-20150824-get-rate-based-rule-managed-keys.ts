import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetRateBasedRuleManagedKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys',
  postXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
