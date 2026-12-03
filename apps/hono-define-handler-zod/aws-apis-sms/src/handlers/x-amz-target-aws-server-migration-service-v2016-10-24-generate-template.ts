import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GenerateTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
