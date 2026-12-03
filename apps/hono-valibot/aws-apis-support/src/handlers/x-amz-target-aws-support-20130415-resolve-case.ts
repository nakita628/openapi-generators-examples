import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResolveCaseRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415ResolveCaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.ResolveCase',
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
      'x-amz-target': v.literal('AWSSupport_20130415.ResolveCase'),
    }),
  ),
  sValidator('json', ResolveCaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
