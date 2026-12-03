import { Hono } from 'hono'
import { postXAmzTargetAWSGlueImportCatalogToGlueHandler } from '../routes'

export const xAmzTargetAwsGlueImportCatalogToGlueHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
  postXAmzTargetAWSGlueImportCatalogToGlueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
