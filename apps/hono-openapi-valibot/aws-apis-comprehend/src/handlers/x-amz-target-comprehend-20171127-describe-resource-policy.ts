import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeResourcePolicyResponseSchema,
  DescribeResourcePolicyRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeResourcePolicy',
  describeRoute({
    operationId: 'DescribeResourcePolicy',
    description:
      'Gets the details of a resource-based policy that is attached to a custom model, including the JSON body of the policy.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('Comprehend_20171127.DescribeResourcePolicy'),
    }),
  ),
  validator('json', DescribeResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
