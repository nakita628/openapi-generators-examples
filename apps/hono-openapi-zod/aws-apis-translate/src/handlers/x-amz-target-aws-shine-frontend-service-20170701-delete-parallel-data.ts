import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShineFrontendService_20170701.DeleteParallelData'),
    }),
  ),
  validator('json', DeleteParallelDataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
