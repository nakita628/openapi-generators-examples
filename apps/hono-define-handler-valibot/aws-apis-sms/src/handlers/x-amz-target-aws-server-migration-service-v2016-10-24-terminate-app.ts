import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024TerminateAppHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024TerminateAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
  postXAmzTargetAWSServerMigrationServiceV20161024TerminateAppHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
