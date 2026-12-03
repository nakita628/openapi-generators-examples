import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeDefaultParameters'",
    }),
  ),
  validator('json', DescribeDefaultParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
