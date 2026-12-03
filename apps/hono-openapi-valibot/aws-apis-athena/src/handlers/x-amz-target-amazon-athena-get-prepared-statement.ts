import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetPreparedStatementOutputSchema,
  GetPreparedStatementInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetPreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
  describeRoute({
    operationId: 'GetPreparedStatement',
    description:
      'Retrieves the prepared statement with the specified name from the specified workgroup.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetPreparedStatementOutputSchema) } },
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
      'x-amz-target': v.literal('AmazonAthena.GetPreparedStatement'),
    }),
  ),
  validator('json', GetPreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
