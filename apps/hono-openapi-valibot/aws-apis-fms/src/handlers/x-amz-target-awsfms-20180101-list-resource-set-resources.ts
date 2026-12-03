import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  ListResourceSetResourcesResponseSchema,
  ListResourceSetResourcesRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListResourceSetResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
  describeRoute({
    operationId: 'ListResourceSetResources',
    description: 'Returns an array of resources that are currently associated to a resource set.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListResourceSetResourcesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '481': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSFMS_20180101.ListResourceSetResources'),
    }),
  ),
  validator('json', ListResourceSetResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
