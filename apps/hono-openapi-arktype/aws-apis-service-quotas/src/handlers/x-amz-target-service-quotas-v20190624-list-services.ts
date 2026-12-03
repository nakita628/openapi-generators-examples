import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  IllegalArgumentExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListServicesResponseSchema,
  ListServicesRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
  describeRoute({
    operationId: 'ListServices',
    description: 'Lists the names and codes for the services integrated with Service Quotas.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListServicesResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'IllegalArgumentException',
        content: { 'application/json': { schema: resolver(IllegalArgumentExceptionSchema) } },
      },
      '482': {
        description: 'InvalidPaginationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidPaginationTokenExceptionSchema) },
        },
      },
      '483': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': "'ServiceQuotasV20190624.ListServices'",
    }),
  ),
  validator('json', ListServicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
