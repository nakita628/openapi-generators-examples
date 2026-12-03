import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateDatabaseRequestSchema } from '../components'

export const xAmzTargetTimestream20181101UpdateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.UpdateDatabase',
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
      'x-amz-target': v.literal('Timestream_20181101.UpdateDatabase'),
    }),
  ),
  sValidator('json', UpdateDatabaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
