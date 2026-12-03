import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidCrossAccountRoleExceptionSchema,
  StartAssessmentRunResponseSchema,
  StartAssessmentRunRequestSchema,
  AgentsAlreadyRunningAssessmentExceptionSchema,
} from '../components'

export const xAmzTargetInspectorServiceStartAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.StartAssessmentRun',
  describeRoute({
    operationId: 'StartAssessmentRun',
    description:
      'Starts the assessment run specified by the ARN of the assessment template. For this API to function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartAssessmentRunResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'NoSuchEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidCrossAccountRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCrossAccountRoleExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'AgentsAlreadyRunningAssessmentException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AgentsAlreadyRunningAssessmentExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ServiceTemporarilyUnavailableExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('InspectorService.StartAssessmentRun'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartAssessmentRunRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
