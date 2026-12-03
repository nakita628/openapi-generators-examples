import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsHandler } from '../routes'

export const xAmzTargetAwsGlueGetDataCatalogEncryptionSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
  postXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
