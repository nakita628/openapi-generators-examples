import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateWebAclMigrationStackHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACLMigrationStack',
  postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
