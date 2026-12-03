import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('AmazonAthena.ListCalculationExecutions'),
    }),
  ),
  validator('json', ListCalculationExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
