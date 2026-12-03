import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateServiceSyncBlockerInputSchema } from '../components'

export const xAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker',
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
      'x-amz-target': v.literal('AwsProton20200720.UpdateServiceSyncBlocker'),
    }),
  ),
  sValidator('json', UpdateServiceSyncBlockerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
