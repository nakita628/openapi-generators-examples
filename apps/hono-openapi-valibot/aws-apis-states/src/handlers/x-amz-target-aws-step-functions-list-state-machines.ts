import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidTokenSchema,
  ListStateMachinesOutputSchema,
  ListStateMachinesInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListStateMachinesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
  describeRoute({
    operationId: 'ListStateMachines',
    description:
      '<p>Lists the existing state machines.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStateMachinesOutputSchema) } },
      },
      '480': {
        description: 'InvalidToken',
        content: { 'application/json': { schema: resolver(InvalidTokenSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSStepFunctions.ListStateMachines'),
    }),
  ),
  validator('json', ListStateMachinesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
