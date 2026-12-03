import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionHandler } from '../routes'

export const xAmzTargetAwsMigrationHubMultiAccountServiceGetHomeRegionHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
  postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
