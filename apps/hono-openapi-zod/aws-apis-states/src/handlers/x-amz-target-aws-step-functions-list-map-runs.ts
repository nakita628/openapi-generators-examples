import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSStepFunctions.ListMapRuns'),
    }),
  ),
  validator('json', ListMapRunsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
