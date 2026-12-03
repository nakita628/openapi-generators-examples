import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetQueryExecutionOutputSchema,
  GetQueryExecutionInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
  describeRoute({
    operationId: 'GetQueryExecution',
    description:
      'Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetQueryExecutionOutputSchema)),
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
        'x-amz-target': Schema.Literal('AmazonAthena.GetQueryExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetQueryExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
