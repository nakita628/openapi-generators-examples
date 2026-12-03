import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UpdateAssessmentTargetRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceUpdateAssessmentTargetHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
  describeRoute({
    operationId: 'UpdateAssessmentTarget',
    description:
      '<p>Updates the assessment target that is specified by the ARN of the assessment target.</p> <p>If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.</p>',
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
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('InspectorService.UpdateAssessmentTarget'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateAssessmentTargetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
