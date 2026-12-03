import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateStateMachineAliasInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsUpdateStateMachineAliasHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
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
      'x-amz-target': "'AWSStepFunctions.UpdateStateMachineAlias'",
    }),
  ),
  sValidator('json', UpdateStateMachineAliasInputSchema),
  (c) => { throw new Error('Not implemented') },
)
