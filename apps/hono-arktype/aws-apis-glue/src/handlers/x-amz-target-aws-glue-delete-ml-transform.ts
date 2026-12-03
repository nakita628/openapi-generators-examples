import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteMLTransformRequestSchema } from '../components'

export const xAmzTargetAwsGlueDeleteMlTransformHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteMLTransform',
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
      'x-amz-target': "'AWSGlue.DeleteMLTransform'",
    }),
  ),
  sValidator('json', DeleteMLTransformRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
