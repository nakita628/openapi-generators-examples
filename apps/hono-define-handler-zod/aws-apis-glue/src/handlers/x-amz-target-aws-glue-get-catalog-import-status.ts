import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetCatalogImportStatusHandler } from '../routes'

export const xAmzTargetAwsGlueGetCatalogImportStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
  postXAmzTargetAWSGlueGetCatalogImportStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
