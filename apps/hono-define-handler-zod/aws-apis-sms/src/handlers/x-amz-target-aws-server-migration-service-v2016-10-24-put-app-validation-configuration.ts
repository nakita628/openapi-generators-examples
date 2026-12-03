import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024PutAppValidationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
