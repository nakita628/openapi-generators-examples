import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsHandler } from '../routes'

export const xAmzTargetAwswaf20190729PutManagedRuleSetVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
  postXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
