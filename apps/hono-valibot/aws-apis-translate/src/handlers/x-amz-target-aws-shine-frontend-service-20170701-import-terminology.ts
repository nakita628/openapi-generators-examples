import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImportTerminologyRequestSchema } from '../components'

export const xAmzTargetAwsShineFrontendService20170701ImportTerminologyHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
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
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.ImportTerminology'),
    }),
  ),
  sValidator('json', ImportTerminologyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
