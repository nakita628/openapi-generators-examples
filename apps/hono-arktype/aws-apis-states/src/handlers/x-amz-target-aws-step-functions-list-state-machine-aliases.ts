import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListStateMachineAliasesInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsListStateMachineAliasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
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
      'x-amz-target': "'AWSStepFunctions.ListStateMachineAliases'",
    }),
  ),
  sValidator('json', ListStateMachineAliasesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
