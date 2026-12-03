import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  ConflictExceptionSchema,
  CreateModelCardExportJobResponseSchema,
  CreateModelCardExportJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateModelCardExportJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelCardExportJob',
  describeRoute({
    operationId: 'CreateModelCardExportJob',
    description: 'Creates an Amazon SageMaker Model Card export job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateModelCardExportJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': v.literal('SageMaker.CreateModelCardExportJob'),
    }),
  ),
  validator('json', CreateModelCardExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
