import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeJob'),
    }),
  ),
  validator('json', DescribeJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
