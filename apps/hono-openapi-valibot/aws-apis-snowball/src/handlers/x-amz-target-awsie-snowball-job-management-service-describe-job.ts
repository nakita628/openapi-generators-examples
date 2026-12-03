import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceExceptionSchema,
  DescribeJobResultSchema,
  DescribeJobRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
  describeRoute({
    operationId: 'DescribeJob',
    description:
      'Returns information about a specific job including shipping information, job status, and other important metadata. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeJobResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeJob'),
    }),
  ),
  validator('json', DescribeJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
