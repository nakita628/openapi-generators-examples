import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComprehendMedical_20181030.StopRxNormInferenceJob'),
    }),
  ),
  validator('json', StopRxNormInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
