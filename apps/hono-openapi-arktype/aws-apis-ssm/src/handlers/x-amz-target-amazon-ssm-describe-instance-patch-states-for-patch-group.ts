import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  DescribeInstancePatchStatesForPatchGroupResultSchema,
  DescribeInstancePatchStatesForPatchGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
  describeRoute({
    operationId: 'DescribeInstancePatchStatesForPatchGroup',
    description:
      'Retrieves the high-level patch state for the managed nodes in the specified patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeInstancePatchStatesForPatchGroupResultSchema),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AmazonSSM.DescribeInstancePatchStatesForPatchGroup'",
    }),
  ),
  validator('json', DescribeInstancePatchStatesForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
