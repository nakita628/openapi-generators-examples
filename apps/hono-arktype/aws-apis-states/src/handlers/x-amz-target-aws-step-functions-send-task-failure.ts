import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendTaskFailureInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsSendTaskFailureHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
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
      'x-amz-target': "'AWSStepFunctions.SendTaskFailure'",
    }),
  ),
  sValidator('json', SendTaskFailureInputSchema),
  (c) => { throw new Error('Not implemented') },
)
