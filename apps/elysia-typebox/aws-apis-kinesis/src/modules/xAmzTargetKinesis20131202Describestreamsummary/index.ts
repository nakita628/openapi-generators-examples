import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConsumerCountObjectSchema,
  DescribeStreamSummaryInputSchema,
  DescribeStreamSummaryOutputSchema,
  EncryptionTypeSchema,
  EnhancedMetricsSchema,
  EnhancedMonitoringListSchema,
  InvalidArgumentExceptionSchema,
  KeyIdSchema,
  LimitExceededExceptionSchema,
  MetricsNameSchema,
  MetricsNameListSchema,
  ResourceNotFoundExceptionSchema,
  RetentionPeriodHoursSchema,
  ShardCountObjectSchema,
  StreamARNSchema,
  StreamDescriptionSummarySchema,
  StreamModeSchema,
  StreamModeDetailsSchema,
  StreamNameSchema,
  StreamStatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202DescribestreamsummaryModel } from './model'

export const xAmzTargetKinesis20131202Describestreamsummary = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConsumerCountObject: ConsumerCountObjectSchema,
    DescribeStreamSummaryInput: DescribeStreamSummaryInputSchema,
    DescribeStreamSummaryOutput: DescribeStreamSummaryOutputSchema,
    EncryptionType: EncryptionTypeSchema,
    EnhancedMetrics: EnhancedMetricsSchema,
    EnhancedMonitoringList: EnhancedMonitoringListSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KeyId: KeyIdSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MetricsName: MetricsNameSchema,
    MetricsNameList: MetricsNameListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetentionPeriodHours: RetentionPeriodHoursSchema,
    ShardCountObject: ShardCountObjectSchema,
    StreamARN: StreamARNSchema,
    StreamDescriptionSummary: StreamDescriptionSummarySchema,
    StreamMode: StreamModeSchema,
    StreamModeDetails: StreamModeDetailsSchema,
    StreamName: StreamNameSchema,
    StreamStatus: StreamStatusSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202DescribestreamsummaryModel.DescribeStreamSummaryHeaders,
    body: 'DescribeStreamSummaryInput',
    response: {
      200: 'DescribeStreamSummaryOutput',
      480: 'ResourceNotFoundException',
      481: 'LimitExceededException',
      482: 'InvalidArgumentException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a summarized description of the specified Kinesis data stream without the shard list.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>The information returned includes the stream name, Amazon Resource Name (ARN), status, record retention period, approximate creation time, monitoring, encryption details, and open shard count. </p> <p> <a>DescribeStreamSummary</a> has a limit of 20 transactions per second per account.</p>',
      operationId: 'DescribeStreamSummary',
    },
  })
