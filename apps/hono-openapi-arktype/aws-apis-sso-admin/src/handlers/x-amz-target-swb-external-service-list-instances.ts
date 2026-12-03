import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ListInstancesResponseSchema,
  ListInstancesRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServiceListInstancesHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ListInstances',
  describeRoute({
    operationId: 'ListInstances',
    description: 'Lists the IAM Identity Center instances that the caller has access to.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInstancesResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'SWBExternalService.ListInstances'",
    }),
  ),
  validator('json', ListInstancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
