import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArnSchema,
  ExecutionDoesNotExistSchema,
  GetExecutionHistoryOutputSchema,
  GetExecutionHistoryInputSchema,
  InvalidTokenSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsGetExecutionHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
  describeRoute({
    operationId: 'GetExecutionHistory',
    description:
      '<p>Returns the history of the specified execution as a list of events. By default, the results are returned in ascending order of the <code>timeStamp</code> of the events. Use the <code>reverseOrder</code> parameter to get the latest events first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetExecutionHistoryOutputSchema) } },
      },
      '480': {
        description: 'ExecutionDoesNotExist',
        content: { 'application/json': { schema: resolver(ExecutionDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
      '482': {
        description: 'InvalidToken',
        content: { 'application/json': { schema: resolver(InvalidTokenSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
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
  validator('json', GetExecutionHistoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
