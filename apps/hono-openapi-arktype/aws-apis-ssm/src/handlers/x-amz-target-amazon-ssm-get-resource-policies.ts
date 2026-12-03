import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
  GetResourcePoliciesResponseSchema,
  GetResourcePoliciesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetResourcePoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
  describeRoute({
    operationId: 'GetResourcePolicies',
    description: 'Returns an array of the <code>Policy</code> object.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResourcePoliciesResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ResourcePolicyInvalidParameterException',
        content: {
          'application/json': { schema: resolver(ResourcePolicyInvalidParameterExceptionSchema) },
        },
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
      'x-amz-target': "'AmazonSSM.GetResourcePolicies'",
    }),
  ),
  validator('json', GetResourcePoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
