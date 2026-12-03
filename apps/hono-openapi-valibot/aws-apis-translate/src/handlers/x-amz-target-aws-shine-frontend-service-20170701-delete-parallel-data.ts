import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TooManyRequestsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InternalServerExceptionSchema,
  DeleteParallelDataResponseSchema,
  DeleteParallelDataRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsShineFrontendService20170701DeleteParallelDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
  describeRoute({
    operationId: 'DeleteParallelData',
    description: 'Deletes a parallel data resource in Amazon Translate.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteParallelDataResponseSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.DeleteParallelData'),
    }),
  ),
  validator('json', DeleteParallelDataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
