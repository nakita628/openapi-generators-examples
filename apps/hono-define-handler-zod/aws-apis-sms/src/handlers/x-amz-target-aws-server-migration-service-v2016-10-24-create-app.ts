import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024CreateAppHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024CreateAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
  postXAmzTargetAWSServerMigrationServiceV20161024CreateAppHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
