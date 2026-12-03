import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DescribeResourcePoliciesResponseSchema,
  DescribeResourcePoliciesRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DescribeResourcePoliciesHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
  describeRoute({
    operationId: 'DescribeResourcePolicies',
    description: 'Lists the resource policies in this account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeResourcePoliciesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': v.literal('Logs_20140328.DescribeResourcePolicies'),
    }),
  ),
  validator('json', DescribeResourcePoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
