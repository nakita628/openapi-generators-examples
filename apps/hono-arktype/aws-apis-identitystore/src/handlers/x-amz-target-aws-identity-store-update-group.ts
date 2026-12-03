import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateGroupRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreUpdateGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.UpdateGroup',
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
      'x-amz-target': "'AWSIdentityStore.UpdateGroup'",
    }),
  ),
  sValidator('json', UpdateGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
