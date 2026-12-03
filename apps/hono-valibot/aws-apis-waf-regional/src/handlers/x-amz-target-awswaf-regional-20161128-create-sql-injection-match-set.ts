import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateSqlInjectionMatchSetRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128CreateSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateSqlInjectionMatchSet',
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
      'x-amz-target': v.literal('AWSWAF_Regional_20161128.CreateSqlInjectionMatchSet'),
    }),
  ),
  sValidator('json', CreateSqlInjectionMatchSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
