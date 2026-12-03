import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(StartAssessmentRunResponseSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
        description: 'InvalidCrossAccountRoleException',
        content: {
          'application/json': { schema: resolver(InvalidCrossAccountRoleExceptionSchema) },
        },
      },
      '486': {
        description: 'AgentsAlreadyRunningAssessmentException',
        content: {
          'application/json': { schema: resolver(AgentsAlreadyRunningAssessmentExceptionSchema) },
        },
      },
      '487': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': { schema: resolver(ServiceTemporarilyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('InspectorService.StartAssessmentRun'),
    }),
  ),
  validator('json', StartAssessmentRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
