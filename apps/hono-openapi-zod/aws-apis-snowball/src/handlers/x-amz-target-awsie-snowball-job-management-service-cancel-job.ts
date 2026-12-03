import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  CancelJobResultSchema,
  CancelJobRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
  describeRoute({
    operationId: 'CancelJob',
    description:
      "Cancels the specified job. You can only cancel a job before its <code>JobState</code> value changes to <code>PreparingAppliance</code>. Requesting the <code>ListJobs</code> or <code>DescribeJob</code> action returns a job's <code>JobState</code> as part of the response element data returned.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelJobResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
      },
      '482': {
        description: 'KMSRequestFailedException',
        content: { 'application/json': { schema: resolver(KMSRequestFailedExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.CancelJob'),
    }),
  ),
  validator('json', CancelJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
