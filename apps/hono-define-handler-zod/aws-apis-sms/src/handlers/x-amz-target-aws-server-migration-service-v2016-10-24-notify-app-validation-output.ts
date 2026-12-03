import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024NotifyAppValidationOutputHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    postXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
