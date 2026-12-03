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
  GetAssessmentReportResponseSchema,
  GetAssessmentReportRequestSchema,
  UnsupportedFeatureExceptionSchema,
} from '../components'

export const xAmzTargetInspectorServiceGetAssessmentReportHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.GetAssessmentReport',
  describeRoute({
    operationId: 'GetAssessmentReport',
    description:
      'Produces an assessment report that includes detailed and comprehensive results of a specified assessment run. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAssessmentReportResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
      },
      '484': {
        description: 'AssessmentRunInProgressException',
        content: {
          'application/json': { schema: resolver(AssessmentRunInProgressExceptionSchema) },
        },
      },
      '485': {
        description: 'UnsupportedFeatureException',
        content: { 'application/json': { schema: resolver(UnsupportedFeatureExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': v.literal('InspectorService.GetAssessmentReport'),
    }),
  ),
  validator('json', GetAssessmentReportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
