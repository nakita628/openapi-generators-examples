import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PutResourceAttributesRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubPutResourceAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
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
      'x-amz-target': v.literal('AWSMigrationHub.PutResourceAttributes'),
    }),
  ),
  sValidator('json', PutResourceAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
