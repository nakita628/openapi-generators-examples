import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CancelStatementRequestSchema } from '../components'

export const xAmzTargetRedshiftDataCancelStatementHandler = new Hono().post(
  '/#X-Amz-Target=RedshiftData.CancelStatement',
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
      'x-amz-target': v.literal('RedshiftData.CancelStatement'),
    }),
  ),
  sValidator('json', CancelStatementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
