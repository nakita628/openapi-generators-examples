import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateWebACLMigrationStackHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateWebAclMigrationStackHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack',
  postXAmzTargetAWSWAF20150824CreateWebACLMigrationStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
