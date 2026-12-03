import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  GetResourcePoliciesResponseSchema,
  GetResourcePoliciesRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetResourcePoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetResourcePolicies',
  describeRoute({
    operationId: 'GetResourcePolicies',
    description:
      "<p>Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy.</p> <p>If you enabled metadata encryption in Data Catalog settings, and you do not have permission on the KMS key, the operation can't return the Data Catalog resource policy.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResourcePoliciesResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '483': {
        description: 'GlueEncryptionException',
        content: { 'application/json': { schema: resolver(GlueEncryptionExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.GetResourcePolicies'",
    }),
  ),
  validator('json', GetResourcePoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
