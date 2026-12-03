import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.ListPHIDetectionJobs'",
    }),
  ),
  validator('json', ListPHIDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
