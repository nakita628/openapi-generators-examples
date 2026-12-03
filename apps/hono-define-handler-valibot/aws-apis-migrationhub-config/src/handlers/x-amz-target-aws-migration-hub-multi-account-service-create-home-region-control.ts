import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlHandler } from '../routes'

export const xAmzTargetAwsMigrationHubMultiAccountServiceCreateHomeRegionControlHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
