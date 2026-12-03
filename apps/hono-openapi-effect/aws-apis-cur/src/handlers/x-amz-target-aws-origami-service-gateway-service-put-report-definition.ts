import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalErrorExceptionSchema,
  ValidationExceptionSchema,
  PutReportDefinitionResponseSchema,
  PutReportDefinitionRequestSchema,
  DuplicateReportNameExceptionSchema,
  ReportLimitReachedExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServicePutReportDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
  describeRoute({
    operationId: 'PutReportDefinition',
    description: 'Creates a new report using the description that you provide.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutReportDefinitionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DuplicateReportNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateReportNameExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ReportLimitReachedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReportLimitReachedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AWSOrigamiServiceGatewayService.PutReportDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutReportDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
