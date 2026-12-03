import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateUserProfileRequestSchema } from '../components'

export const xAmzTargetCodeStar20170419CreateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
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
      'x-amz-target': v.literal('CodeStar_20170419.CreateUserProfile'),
    }),
  ),
  sValidator('json', CreateUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
