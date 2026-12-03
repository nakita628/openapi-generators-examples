import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribeInstancePatchStatesResultSchema,
  DescribeInstancePatchStatesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
  describeRoute({
    operationId: 'DescribeInstancePatchStates',
    description: 'Retrieves the high-level patch state of one or more managed nodes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInstancePatchStatesResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeInstancePatchStates'",
    }),
  ),
  validator('json', DescribeInstancePatchStatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
