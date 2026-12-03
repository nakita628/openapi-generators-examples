import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonSSM.DescribeInstancePatchStatesForPatchGroup'),
    }),
  ),
  validator('json', DescribeInstancePatchStatesForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
