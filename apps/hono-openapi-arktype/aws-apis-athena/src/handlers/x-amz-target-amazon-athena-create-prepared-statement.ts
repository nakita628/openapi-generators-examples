import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  CreatePreparedStatementOutputSchema,
  CreatePreparedStatementInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaCreatePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
  describeRoute({
    operationId: 'CreatePreparedStatement',
    description: 'Creates a prepared statement for use with SQL queries in Athena.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreatePreparedStatementOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.CreatePreparedStatement'",
    }),
  ),
  validator('json', CreatePreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
