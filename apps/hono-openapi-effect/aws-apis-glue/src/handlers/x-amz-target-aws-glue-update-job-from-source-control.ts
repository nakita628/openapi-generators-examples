import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  AlreadyExistsExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  UpdateJobFromSourceControlResponseSchema,
  UpdateJobFromSourceControlRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueUpdateJobFromSourceControlHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
  describeRoute({
    operationId: 'UpdateJobFromSourceControl',
    description:
      '<p>Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts.</p> <p>This API supports optional parameters which take in the repository information.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateJobFromSourceControlResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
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
      '484': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationTimeoutExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.UpdateJobFromSourceControl'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateJobFromSourceControlRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
