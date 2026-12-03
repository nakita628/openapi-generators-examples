import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateAliasRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAlias',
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
      'x-amz-target': v.literal('WorkMailService.CreateAlias'),
    }),
  ),
  sValidator('json', CreateAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
