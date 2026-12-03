import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  CancelBatchPredictionJobResultSchema,
  CancelBatchPredictionJobRequestSchema,
} from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeCancelBatchPredictionJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob',
  describeRoute({
    operationId: 'CancelBatchPredictionJob',
    description: 'Cancels the specified batch prediction job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelBatchPredictionJobResultSchema) } },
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
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSHawksNestServiceFacade.CancelBatchPredictionJob'),
    }),
  ),
  validator('json', CancelBatchPredictionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
