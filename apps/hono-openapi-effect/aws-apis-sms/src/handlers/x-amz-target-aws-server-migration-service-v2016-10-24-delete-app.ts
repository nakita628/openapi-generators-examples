import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  DeleteAppResponseSchema,
  DeleteAppRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
  describeRoute({
    operationId: 'DeleteApp',
    description:
      'Deletes the specified application. Optionally deletes the launched stack associated with the application and all Server Migration Service replication jobs for servers in the application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteAppResponseSchema)),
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
        'x-amz-target': Schema.Literal('AWSServerMigrationService_V2016_10_24.DeleteApp'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAppRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
