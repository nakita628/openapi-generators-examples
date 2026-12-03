import { Elysia } from 'elysia'
import {
  AttackStatisticsDataItemSchema,
  AttackStatisticsDataListSchema,
  AttackVolumeSchema,
  AttackVolumeStatisticsSchema,
  DescribeAttackStatisticsRequestSchema,
  DescribeAttackStatisticsResponseSchema,
  DoubleSchema,
  InternalErrorExceptionSchema,
  LongSchema,
  TimeRangeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DescribeattackstatisticsModel } from './model'

export const xAmzTargetAwsshield20160616Describeattackstatistics = new Elysia()
  .model({
    AttackStatisticsDataItem: AttackStatisticsDataItemSchema,
    AttackStatisticsDataList: AttackStatisticsDataListSchema,
    AttackVolume: AttackVolumeSchema,
    AttackVolumeStatistics: AttackVolumeStatisticsSchema,
    DescribeAttackStatisticsRequest: DescribeAttackStatisticsRequestSchema,
    DescribeAttackStatisticsResponse: DescribeAttackStatisticsResponseSchema,
    Double: DoubleSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    Long: LongSchema,
    TimeRange: TimeRangeSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsshield20160616DescribeattackstatisticsModel.DescribeAttackStatisticsHeaders,
    body: 'DescribeAttackStatisticsRequest',
    response: { 200: 'DescribeAttackStatisticsResponse', 480: 'InternalErrorException' },
    detail: {
      tags: [],
      description:
        "<p>Provides information about the number and type of attacks Shield has detected in the last year for all resources that belong to your account, regardless of whether you've defined Shield protections for them. This operation is available to Shield customers as well as to Shield Advanced customers.</p> <p>The operation returns data for the time range of midnight UTC, one year ago, to midnight UTC, today. For example, if the current time is <code>2020-10-26 15:39:32 PDT</code>, equal to <code>2020-10-26 22:39:32 UTC</code>, then the time range for the attack data returned is from <code>2019-10-26 00:00:00 UTC</code> to <code>2020-10-26 00:00:00 UTC</code>. </p> <p>The time range indicates the period covered by the attack statistics data items.</p>",
      operationId: 'DescribeAttackStatistics',
    },
  })
