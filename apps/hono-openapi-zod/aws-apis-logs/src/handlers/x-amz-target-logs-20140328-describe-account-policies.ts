import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationAbortedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DescribeAccountPoliciesResponseSchema,
  DescribeAccountPoliciesRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DescribeAccountPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
  describeRoute({
    operationId: 'DescribeAccountPolicies',
    description: 'Returns a list of all CloudWatch Logs account policies in the account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAccountPoliciesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OperationAbortedException',
        content: { 'application/json': { schema: resolver(OperationAbortedExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('Logs_20140328.DescribeAccountPolicies'),
    }),
  ),
  validator('json', DescribeAccountPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
