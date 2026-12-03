import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDataCatalogEncryptionSettingsRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetDataCatalogEncryptionSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.GetDataCatalogEncryptionSettings'",
    }),
  ),
  sValidator('json', GetDataCatalogEncryptionSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
