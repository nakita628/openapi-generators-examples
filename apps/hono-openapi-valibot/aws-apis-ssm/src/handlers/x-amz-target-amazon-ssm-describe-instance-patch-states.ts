import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('AmazonSSM.DescribeInstancePatchStates'),
    }),
  ),
  validator('json', DescribeInstancePatchStatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
