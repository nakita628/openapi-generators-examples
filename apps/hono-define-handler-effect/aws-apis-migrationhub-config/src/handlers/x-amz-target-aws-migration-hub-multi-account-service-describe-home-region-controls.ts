import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler } from '../routes'

export const xAmzTargetAwsMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
