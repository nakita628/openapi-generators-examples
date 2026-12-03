import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetActivityTaskInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsGetActivityTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.GetActivityTask',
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
      'x-amz-target': "'AWSStepFunctions.GetActivityTask'",
    }),
  ),
  sValidator('json', GetActivityTaskInputSchema),
  (c) => { throw new Error('Not implemented') },
)
