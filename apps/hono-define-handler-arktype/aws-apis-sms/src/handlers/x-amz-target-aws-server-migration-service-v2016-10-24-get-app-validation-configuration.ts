import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppValidationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
