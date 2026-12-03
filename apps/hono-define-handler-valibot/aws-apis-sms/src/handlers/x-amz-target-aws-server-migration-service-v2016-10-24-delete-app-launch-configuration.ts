import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppLaunchConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
