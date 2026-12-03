import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServiceMetricNameSchema,
  ContainerServiceNameSchema,
  GetContainerServiceMetricDataRequestSchema,
  GetContainerServiceMetricDataResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  MetricDatapointSchema,
  MetricDatapointListSchema,
  MetricPeriodSchema,
  MetricStatisticSchema,
  MetricStatisticListSchema,
  MetricUnitSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  DoubleSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontainerservicemetricdataModel } from './model'

export const xAmzTargetLightsail20161128Getcontainerservicemetricdata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServiceMetricName: ContainerServiceMetricNameSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    GetContainerServiceMetricDataRequest: GetContainerServiceMetricDataRequestSchema,
    GetContainerServiceMetricDataResult: GetContainerServiceMetricDataResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    MetricDatapoint: MetricDatapointSchema,
    MetricDatapointList: MetricDatapointListSchema,
    MetricPeriod: MetricPeriodSchema,
    MetricStatistic: MetricStatisticSchema,
    MetricStatisticList: MetricStatisticListSchema,
    MetricUnit: MetricUnitSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Double: DoubleSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetcontainerservicemetricdataModel.GetContainerServiceMetricDataHeaders,
      body: 'GetContainerServiceMetricDataRequest',
      response: {
        200: 'GetContainerServiceMetricDataResult',
        480: 'ServiceException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'AccessDeniedException',
        484: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the data points of a specific metric of your Amazon Lightsail container service.</p> <p>Metrics report the utilization of your resources. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
        operationId: 'GetContainerServiceMetricData',
      },
    },
  )
