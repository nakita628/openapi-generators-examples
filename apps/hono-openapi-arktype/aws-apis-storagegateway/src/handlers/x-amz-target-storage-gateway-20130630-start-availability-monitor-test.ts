import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  StartAvailabilityMonitorTestOutputSchema,
  StartAvailabilityMonitorTestInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
  describeRoute({
    operationId: 'StartAvailabilityMonitorTest',
    description:
      "<p>Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the <code>DescribeAvailabilityMonitorTest</code> API.</p> <note> <p>Starting this test will cause your gateway to go offline for a brief period.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartAvailabilityMonitorTestOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.StartAvailabilityMonitorTest'",
    }),
  ),
  validator('json', StartAvailabilityMonitorTestInputSchema),
  (c) => { throw new Error('Not implemented') },
)
