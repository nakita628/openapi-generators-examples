import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  StopRxNormInferenceJobResponseSchema,
  StopRxNormInferenceJobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030StopRxNormInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
  describeRoute({
    operationId: 'StopRxNormInferenceJob',
    description: 'Stops an InferRxNorm inference job in progress.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopRxNormInferenceJobResponseSchema) } },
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
      'x-amz-target': v.literal('ComprehendMedical_20181030.StopRxNormInferenceJob'),
    }),
  ),
  validator('json', StopRxNormInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
