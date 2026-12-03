import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.StopRxNormInferenceJob'",
    }),
  ),
  validator('json', StopRxNormInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
