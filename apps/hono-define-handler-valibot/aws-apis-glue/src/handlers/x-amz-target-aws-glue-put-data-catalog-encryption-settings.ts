import { Hono } from 'hono'
import { postXAmzTargetAWSGluePutDataCatalogEncryptionSettingsHandler } from '../routes'

export const xAmzTargetAwsGluePutDataCatalogEncryptionSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
  postXAmzTargetAWSGluePutDataCatalogEncryptionSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
