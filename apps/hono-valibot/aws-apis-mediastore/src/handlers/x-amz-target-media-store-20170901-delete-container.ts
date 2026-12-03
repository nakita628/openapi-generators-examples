import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteContainerInputSchema } from '../components'

export const xAmzTargetMediaStore20170901DeleteContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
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
      'x-amz-target': v.literal('MediaStore_20170901.DeleteContainer'),
    }),
  ),
  sValidator('json', DeleteContainerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
