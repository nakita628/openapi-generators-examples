import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppValidationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
