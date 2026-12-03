import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DescribeQueryDefinitionsResponseSchema,
  DescribeQueryDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DescribeQueryDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
  describeRoute({
    operationId: 'DescribeQueryDefinitions',
    description:
      '<p>This operation returns a paginated list of your saved CloudWatch Logs Insights query definitions.</p> <p>You can use the <code>queryDefinitionNamePrefix</code> parameter to limit the results to only the query definitions that have names that start with a certain string.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeQueryDefinitionsResponseSchema) },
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
      'x-amz-target': "'Logs_20140328.DescribeQueryDefinitions'",
    }),
  ),
  validator('json', DescribeQueryDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
