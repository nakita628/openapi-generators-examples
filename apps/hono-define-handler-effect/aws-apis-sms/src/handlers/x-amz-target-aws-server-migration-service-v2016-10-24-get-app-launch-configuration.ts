import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppLaunchConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
