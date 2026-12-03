import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCustomEntityTypeRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetCustomEntityTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCustomEntityType',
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
      'x-amz-target': "'AWSGlue.GetCustomEntityType'",
    }),
  ),
  sValidator('json', GetCustomEntityTypeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
