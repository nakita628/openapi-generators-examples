import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceConflictExceptionSchema,
  InvalidRequestContentExceptionSchema,
  InvalidRuntimeExceptionSchema,
  InvokeAsyncResponseSchema,
} from '../components'

export const _20141113Handler = new Hono().post(
  '/2014-11-13/functions/:FunctionName/invoke-async/',
  describeRoute({
    deprecated: true,
    operationId: 'InvokeAsync',
    description:
      '<important> <p>For asynchronous function invocation, use <a>Invoke</a>.</p> </important> <p>Invokes a function asynchronously.</p>',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(InvokeAsyncResponseSchema) } },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestContentException',
        content: { 'application/json': { schema: resolver(InvalidRequestContentExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRuntimeException',
        content: { 'application/json': { schema: resolver(InvalidRuntimeExceptionSchema) } },
      },
      '484': {
        description: 'ResourceConflictException',
        content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(170),
    }),
  ),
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
    }),
  ),
  validator(
    'json',
    z.object({
      InvokeArgs: z
        .string()
        .meta({
          description: 'The JSON that you want to provide to your Lambda function as input.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
