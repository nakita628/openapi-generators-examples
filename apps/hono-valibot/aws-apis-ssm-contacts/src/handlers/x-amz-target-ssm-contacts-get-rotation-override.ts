import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetRotationOverrideRequestSchema } from '../components'

export const xAmzTargetSsmContactsGetRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetRotationOverride',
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
      'x-amz-target': v.literal('SSMContacts.GetRotationOverride'),
    }),
  ),
  sValidator('json', GetRotationOverrideRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
