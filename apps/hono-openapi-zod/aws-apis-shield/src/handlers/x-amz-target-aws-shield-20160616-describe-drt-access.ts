import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.DescribeDRTAccess'),
    }),
  ),
  validator('json', DescribeDRTAccessRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
