import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateHandler } from '../routes'

export const xAmzTargetAwswaf20190729UpdateManagedRuleSetVersionExpiryDateHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
  postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
