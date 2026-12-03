import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteCustomEntityTypeRequestSchema } from '../components'

export const xAmzTargetAwsGlueDeleteCustomEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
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
      'x-amz-target': "'AWSGlue.DeleteCustomEntityType'",
    }),
  ),
  sValidator('json', DeleteCustomEntityTypeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
