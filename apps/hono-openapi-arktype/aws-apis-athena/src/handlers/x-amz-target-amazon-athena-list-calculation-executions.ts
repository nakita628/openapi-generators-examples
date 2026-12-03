import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListCalculationExecutionsResponseSchema,
  ListCalculationExecutionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListCalculationExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
  describeRoute({
    operationId: 'ListCalculationExecutions',
    description:
      'Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListCalculationExecutionsResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.ListCalculationExecutions'",
    }),
  ),
  validator('json', ListCalculationExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
