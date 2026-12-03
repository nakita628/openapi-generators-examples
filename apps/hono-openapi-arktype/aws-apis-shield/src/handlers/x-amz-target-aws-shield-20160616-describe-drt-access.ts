import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeDRTAccessResponseSchema,
  DescribeDRTAccessRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DescribeDrtAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
  describeRoute({
    operationId: 'DescribeDRTAccess',
    description:
      'Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDRTAccessResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AWSShield_20160616.DescribeDRTAccess'",
    }),
  ),
  validator('json', DescribeDRTAccessRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
