import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeResourcePolicies'",
    }),
  ),
  validator('json', DescribeResourcePoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
