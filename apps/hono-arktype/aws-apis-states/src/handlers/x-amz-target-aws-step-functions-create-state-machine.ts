import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateStateMachineInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsCreateStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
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
      'x-amz-target': "'AWSStepFunctions.CreateStateMachine'",
    }),
  ),
  sValidator('json', CreateStateMachineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
