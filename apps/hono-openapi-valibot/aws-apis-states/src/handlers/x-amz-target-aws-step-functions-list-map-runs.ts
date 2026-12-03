import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArnSchema,
  ExecutionDoesNotExistSchema,
  InvalidTokenSchema,
  ListMapRunsOutputSchema,
  ListMapRunsInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListMapRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListMapRuns',
  describeRoute({
    operationId: 'ListMapRuns',
    description:
      'Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call <code>DescribeMapRun</code> to obtain more information, if needed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMapRunsOutputSchema) } },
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
      'x-amz-target': v.literal('AWSStepFunctions.ListMapRuns'),
    }),
  ),
  validator('json', ListMapRunsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
