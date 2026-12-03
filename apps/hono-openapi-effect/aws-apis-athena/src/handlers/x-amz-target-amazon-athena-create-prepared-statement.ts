import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreatePreparedStatementOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonAthena.CreatePreparedStatement'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreatePreparedStatementInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
