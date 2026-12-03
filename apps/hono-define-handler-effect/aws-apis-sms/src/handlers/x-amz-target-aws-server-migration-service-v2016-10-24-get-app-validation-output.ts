import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppValidationOutputHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
