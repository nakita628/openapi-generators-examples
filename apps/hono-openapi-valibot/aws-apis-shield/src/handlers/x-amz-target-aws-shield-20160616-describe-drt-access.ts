import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShield_20160616.DescribeDRTAccess'),
    }),
  ),
  validator('json', DescribeDRTAccessRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
