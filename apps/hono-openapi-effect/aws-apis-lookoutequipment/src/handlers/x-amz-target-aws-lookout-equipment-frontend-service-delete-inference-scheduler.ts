import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteInferenceSchedulerRequestSchema,
} from '../components'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
    describeRoute({
      operationId: 'DeleteInferenceScheduler',
      description:
        'Deletes an inference scheduler that has been set up. Already processed output results are not affected. ',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteInferenceSchedulerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
