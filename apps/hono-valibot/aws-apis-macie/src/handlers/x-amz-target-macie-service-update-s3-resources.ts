import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateS3ResourcesRequestSchema } from '../components'

export const xAmzTargetMacieServiceUpdateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.UpdateS3Resources',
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
      'x-amz-target': v.literal('MacieService.UpdateS3Resources'),
    }),
  ),
  sValidator('json', UpdateS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
