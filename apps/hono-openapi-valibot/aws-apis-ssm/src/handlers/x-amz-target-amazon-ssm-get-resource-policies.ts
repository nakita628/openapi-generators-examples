import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.GetResourcePolicies'),
    }),
  ),
  validator('json', GetResourcePoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
