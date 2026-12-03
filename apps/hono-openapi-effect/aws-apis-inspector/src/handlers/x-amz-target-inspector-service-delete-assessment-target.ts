import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  AssessmentRunInProgressExceptionSchema,
  DeleteAssessmentTargetRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDeleteAssessmentTargetHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
  describeRoute({
    operationId: 'DeleteAssessmentTarget',
    description:
      'Deletes the assessment target that is specified by the ARN of the assessment target.',
    responses: {
      '200': { description: 'Success' },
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
        description: 'AssessmentRunInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssessmentRunInProgressExceptionSchema)),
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
        'x-amz-target': Schema.Literal('InspectorService.DeleteAssessmentTarget'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAssessmentTargetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
