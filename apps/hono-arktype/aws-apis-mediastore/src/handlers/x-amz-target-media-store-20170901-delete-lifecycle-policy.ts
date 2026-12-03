import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteLifecyclePolicyInputSchema } from '../components'

export const xAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DeleteLifecyclePolicy'",
    }),
  ),
  sValidator('json', DeleteLifecyclePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
