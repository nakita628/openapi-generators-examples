import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  DescribeDefaultParametersResponseSchema,
  DescribeDefaultParametersRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DescribeDefaultParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
  describeRoute({
    operationId: 'DescribeDefaultParameters',
    description: 'Returns the default system parameter information for the DAX caching software.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDefaultParametersResponseSchema) },
        },
      },
      '480': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AmazonDAXV3.DescribeDefaultParameters'),
    }),
  ),
  validator('json', DescribeDefaultParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
