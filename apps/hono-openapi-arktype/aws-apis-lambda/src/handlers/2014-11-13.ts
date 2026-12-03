import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    }),
  ),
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
    }),
  ),
  validator(
    'json',
    type({
      InvokeArgs: type('string').describe(
        'The JSON that you want to provide to your Lambda function as input.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
