import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024PutAppLaunchConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
