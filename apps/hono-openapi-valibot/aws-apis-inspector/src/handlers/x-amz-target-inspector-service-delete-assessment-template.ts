import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  AssessmentRunInProgressExceptionSchema,
  DeleteAssessmentTemplateRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDeleteAssessmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
  describeRoute({
    operationId: 'DeleteAssessmentTemplate',
    description:
      'Deletes the assessment template that is specified by the ARN of the assessment template.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AssessmentRunInProgressException',
        content: {
          'application/json': { schema: resolver(AssessmentRunInProgressExceptionSchema) },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
      },
      '485': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': { schema: resolver(ServiceTemporarilyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('InspectorService.DeleteAssessmentTemplate'),
    }),
  ),
  validator('json', DeleteAssessmentTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
