import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ListComponentsResponseSchema,
  ListComponentsRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceListComponentsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
  describeRoute({
    operationId: 'ListComponents',
    description: 'Lists the auto-grouped, standalone, and custom components of the application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListComponentsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'EC2WindowsBarleyService.ListComponents'",
    }),
  ),
  validator('json', ListComponentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
