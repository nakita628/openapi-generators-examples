import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutSchemaVersionMetadataInputSchema } from '../components'

export const xAmzTargetAwsGluePutSchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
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
      'x-amz-target': "'AWSGlue.PutSchemaVersionMetadata'",
    }),
  ),
  sValidator('json', PutSchemaVersionMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
