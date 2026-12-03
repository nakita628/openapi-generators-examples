import { Elysia } from 'elysia'
import {
  AvailabilityMonitorTestStatusSchema,
  DescribeAvailabilityMonitorTestInputSchema,
  DescribeAvailabilityMonitorTestOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribeavailabilitymonitortestModel } from './model'

export const xAmzTargetStoragegateway20130630Describeavailabilitymonitortest = new Elysia()
  .model({
    AvailabilityMonitorTestStatus: AvailabilityMonitorTestStatusSchema,
    DescribeAvailabilityMonitorTestInput: DescribeAvailabilityMonitorTestInputSchema,
    DescribeAvailabilityMonitorTestOutput: DescribeAvailabilityMonitorTestOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Time: TimeSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribeavailabilitymonitortestModel.DescribeAvailabilityMonitorTestHeaders,
      body: 'DescribeAvailabilityMonitorTestInput',
      response: {
        200: 'DescribeAvailabilityMonitorTestOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null.",
        operationId: 'DescribeAvailabilityMonitorTest',
      },
    },
  )
