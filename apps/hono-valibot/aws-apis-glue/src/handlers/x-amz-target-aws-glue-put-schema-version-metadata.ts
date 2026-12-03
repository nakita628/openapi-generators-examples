import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PutSchemaVersionMetadataInputSchema } from '../components'

export const xAmzTargetAwsGluePutSchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.PutSchemaVersionMetadata'),
    }),
  ),
  sValidator('json', PutSchemaVersionMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
