import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeFHIRExportJobResponseSchema,
  DescribeFHIRExportJobRequestSchema,
} from '../components'

export const xAmzTargetHealthLakeDescribeFhirExportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
  describeRoute({
    operationId: 'DescribeFHIRExportJob',
    description:
      'Displays the properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeFHIRExportJobResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': v.literal('HealthLake.DescribeFHIRExportJob'),
    }),
  ),
  validator('json', DescribeFHIRExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
