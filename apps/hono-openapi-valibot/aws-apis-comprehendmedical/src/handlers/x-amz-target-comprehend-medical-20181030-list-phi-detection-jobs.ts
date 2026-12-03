import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  ListPHIDetectionJobsResponseSchema,
  ListPHIDetectionJobsRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030ListPhiDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
  describeRoute({
    operationId: 'ListPHIDetectionJobs',
    description:
      'Gets a list of protected health information (PHI) detection jobs that you have submitted.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPHIDetectionJobsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': v.literal('ComprehendMedical_20181030.ListPHIDetectionJobs'),
    }),
  ),
  validator('json', ListPHIDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
