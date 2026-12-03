import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeAvailabilityMonitorTestOutputSchema,
  DescribeAvailabilityMonitorTestInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
    describeRoute({
      operationId: 'DescribeAvailabilityMonitorTest',
      description:
        "Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAvailabilityMonitorTestOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidGatewayRequestException',
          content: {
            'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) },
          },
        },
        '481': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
        'x-amz-target': v.literal('StorageGateway_20130630.DescribeAvailabilityMonitorTest'),
      }),
    ),
    validator('json', DescribeAvailabilityMonitorTestInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
