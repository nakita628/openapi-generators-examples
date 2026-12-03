import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetExecutionHistoryInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsGetExecutionHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AWSStepFunctions.GetExecutionHistory'",
    }),
  ),
  sValidator('json', GetExecutionHistoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
