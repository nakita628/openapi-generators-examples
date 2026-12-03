import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceUnavailableExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSecurityPoliciesResponseSchema,
  ListSecurityPoliciesRequestSchema,
} from '../components'

export const xAmzTargetTransferServiceListSecurityPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListSecurityPolicies',
  describeRoute({
    operationId: 'ListSecurityPolicies',
    description:
      'Lists the security policies that are attached to your file transfer protocol-enabled servers.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSecurityPoliciesResponseSchema) } },
      },
      '480': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'TransferService.ListSecurityPolicies'",
    }),
  ),
  validator('json', ListSecurityPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
