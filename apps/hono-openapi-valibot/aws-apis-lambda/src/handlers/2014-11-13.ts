import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(170),
      ),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      InvokeArgs: v.pipe(
        v.string(),
        v.description('The JSON that you want to provide to your Lambda function as input.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
