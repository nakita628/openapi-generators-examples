import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListResourceSetResources'",
    }),
  ),
  validator('json', ListResourceSetResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
