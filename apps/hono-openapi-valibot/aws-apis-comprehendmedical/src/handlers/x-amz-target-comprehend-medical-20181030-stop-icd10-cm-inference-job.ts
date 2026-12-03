import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  StopICD10CMInferenceJobResponseSchema,
  StopICD10CMInferenceJobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030StopIcd10CmInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
  describeRoute({
    operationId: 'StopICD10CMInferenceJob',
    description: 'Stops an InferICD10CM inference job in progress.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StopICD10CMInferenceJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('ComprehendMedical_20181030.StopICD10CMInferenceJob'),
    }),
  ),
  validator('json', StopICD10CMInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
