import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  GenerateChangeSetResponseSchema,
  GenerateChangeSetRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024GenerateChangeSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
  describeRoute({
    operationId: 'GenerateChangeSet',
    description:
      'Generates a target change set for a currently launched stack and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenerateChangeSetResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UnauthorizedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalError',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InternalErrorSchema)) },
        },
      },
      '484': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSServerMigrationService_V2016_10_24.GenerateChangeSet'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GenerateChangeSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
