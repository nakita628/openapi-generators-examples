import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateDatabaseRequestSchema } from '../components'

export const xAmzTargetAwsGlueCreateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDatabase',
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
      'x-amz-target': v.literal('AWSGlue.CreateDatabase'),
    }),
  ),
  sValidator('json', CreateDatabaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
