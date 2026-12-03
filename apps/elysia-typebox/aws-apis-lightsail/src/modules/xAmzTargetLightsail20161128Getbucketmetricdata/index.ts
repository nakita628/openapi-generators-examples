import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BucketMetricNameSchema,
  BucketNameSchema,
  GetBucketMetricDataRequestSchema,
  GetBucketMetricDataResultSchema,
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
import { XAmzTargetLightsail20161128GetbucketmetricdataModel } from './model'

export const xAmzTargetLightsail20161128Getbucketmetricdata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketMetricName: BucketMetricNameSchema,
    BucketName: BucketNameSchema,
    GetBucketMetricDataRequest: GetBucketMetricDataRequestSchema,
    GetBucketMetricDataResult: GetBucketMetricDataResultSchema,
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
  .post('/#X-Amz-Target=Lightsail_20161128.GetBucketMetricData', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetbucketmetricdataModel.GetBucketMetricDataHeaders,
    body: 'GetBucketMetricDataRequest',
    response: {
      200: 'GetBucketMetricDataResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'ServiceException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the data points of a specific metric for an Amazon Lightsail bucket.</p> <p>Metrics report the utilization of a bucket. View and collect metric data regularly to monitor the number of objects stored in a bucket (including object versions) and the storage space used by those objects.</p>',
      operationId: 'GetBucketMetricData',
    },
  })
