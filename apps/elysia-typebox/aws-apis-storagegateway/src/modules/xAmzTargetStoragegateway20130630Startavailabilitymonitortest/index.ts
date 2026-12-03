import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  StartAvailabilityMonitorTestInputSchema,
  StartAvailabilityMonitorTestOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630StartavailabilitymonitortestModel } from './model'

export const xAmzTargetStoragegateway20130630Startavailabilitymonitortest = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    StartAvailabilityMonitorTestInput: StartAvailabilityMonitorTestInputSchema,
    StartAvailabilityMonitorTestOutput: StartAvailabilityMonitorTestOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630StartavailabilitymonitortestModel.StartAvailabilityMonitorTestHeaders,
      body: 'StartAvailabilityMonitorTestInput',
      response: {
        200: 'StartAvailabilityMonitorTestOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "<p>Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the <code>DescribeAvailabilityMonitorTest</code> API.</p> <note> <p>Starting this test will cause your gateway to go offline for a brief period.</p> </note>",
        operationId: 'StartAvailabilityMonitorTest',
      },
    },
  )
