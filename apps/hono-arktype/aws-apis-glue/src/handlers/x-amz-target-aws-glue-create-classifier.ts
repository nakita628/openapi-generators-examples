import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateClassifierRequestSchema } from '../components'

export const xAmzTargetAwsGlueCreateClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateClassifier',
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
      'x-amz-target': "'AWSGlue.CreateClassifier'",
    }),
  ),
  sValidator('json', CreateClassifierRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
