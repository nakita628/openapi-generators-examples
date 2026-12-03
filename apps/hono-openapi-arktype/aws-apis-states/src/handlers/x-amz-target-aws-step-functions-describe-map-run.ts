import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArnSchema,
  ResourceNotFoundSchema,
  DescribeMapRunOutputSchema,
  DescribeMapRunInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsDescribeMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
  describeRoute({
    operationId: 'DescribeMapRun',
    description:
      'Provides information about a Map Run\'s configuration, progress, and results. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeMapRunOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AWSStepFunctions.DescribeMapRun'",
    }),
  ),
  validator('json', DescribeMapRunInputSchema),
  (c) => { throw new Error('Not implemented') },
)
