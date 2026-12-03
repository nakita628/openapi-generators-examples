import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.DescribeJob'",
    }),
  ),
  validator('json', DescribeJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
