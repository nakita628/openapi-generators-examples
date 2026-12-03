import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetRateBasedStatementManagedKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
  postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
