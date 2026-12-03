import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetResourceSetResponseSchema,
  GetResourceSetRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetResourceSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
  describeRoute({
    operationId: 'GetResourceSet',
    description: 'Gets information about a specific resource set.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResourceSetResponseSchema) } },
      },
      '480': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSFMS_20180101.GetResourceSet'),
    }),
  ),
  validator('json', GetResourceSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
