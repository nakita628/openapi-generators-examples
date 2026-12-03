import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AssociateKmsKeyRequestSchema } from '../components'

export const xAmzTargetLogs20140328AssociateKmsKeyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.AssociateKmsKey',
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
      'x-amz-target': v.literal('Logs_20140328.AssociateKmsKey'),
    }),
  ),
  sValidator('json', AssociateKmsKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
