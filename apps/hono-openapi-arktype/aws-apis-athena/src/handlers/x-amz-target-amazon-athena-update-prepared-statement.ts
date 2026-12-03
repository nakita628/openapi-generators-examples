import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdatePreparedStatementOutputSchema,
  UpdatePreparedStatementInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaUpdatePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
  describeRoute({
    operationId: 'UpdatePreparedStatement',
    description: 'Updates a prepared statement.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdatePreparedStatementOutputSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonAthena.UpdatePreparedStatement'",
    }),
  ),
  validator('json', UpdatePreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
