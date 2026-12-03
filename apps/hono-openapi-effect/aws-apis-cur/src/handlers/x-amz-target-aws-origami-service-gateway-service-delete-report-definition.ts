import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteReportDefinitionResponseSchema,
  DeleteReportDefinitionRequestSchema,
  InternalErrorExceptionSchema,
  ValidationExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    describeRoute({
      operationId: 'DeleteReportDefinition',
      description: 'Deletes the specified report.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteReportDefinitionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AWSOrigamiServiceGatewayService.DeleteReportDefinition'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteReportDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
