import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DecreaseStreamRetentionPeriodInputSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetentionPeriodHoursSchema,
  StreamARNSchema,
  StreamNameSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202DecreasestreamretentionperiodModel } from './model'

export const xAmzTargetKinesis20131202Decreasestreamretentionperiod = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DecreaseStreamRetentionPeriodInput: DecreaseStreamRetentionPeriodInputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionPeriodHours: RetentionPeriodHoursSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
  })
  .post(
    '/#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesis20131202DecreasestreamretentionperiodModel.DecreaseStreamRetentionPeriodHeaders,
      body: 'DecreaseStreamRetentionPeriodInput',
      response: {
        200: t.Void(),
        480: 'ResourceInUseException',
        481: 'ResourceNotFoundException',
        482: 'LimitExceededException',
        483: 'InvalidArgumentException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          "<p>Decreases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The minimum value of a stream's retention period is 24 hours.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>This operation may result in lost data. For example, if the stream's retention period is 48 hours and is decreased to 24 hours, any data already in the stream that is older than 24 hours is inaccessible.</p>",
        operationId: 'DecreaseStreamRetentionPeriod',
      },
    },
  )
