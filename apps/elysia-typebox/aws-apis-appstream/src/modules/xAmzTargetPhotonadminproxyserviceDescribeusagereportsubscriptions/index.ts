import { Elysia } from 'elysia'
import {
  DescribeUsageReportSubscriptionsRequestSchema,
  DescribeUsageReportSubscriptionsResultSchema,
  IntegerSchema,
  InvalidAccountStatusExceptionSchema,
  LastReportGenerationExecutionErrorSchema,
  LastReportGenerationExecutionErrorsSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  UsageReportExecutionErrorCodeSchema,
  UsageReportScheduleSchema,
  UsageReportSubscriptionSchema,
  UsageReportSubscriptionListSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeusagereportsubscriptionsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeusagereportsubscriptions = new Elysia()
  .model({
    DescribeUsageReportSubscriptionsRequest: DescribeUsageReportSubscriptionsRequestSchema,
    DescribeUsageReportSubscriptionsResult: DescribeUsageReportSubscriptionsResultSchema,
    Integer: IntegerSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    LastReportGenerationExecutionError: LastReportGenerationExecutionErrorSchema,
    LastReportGenerationExecutionErrors: LastReportGenerationExecutionErrorsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UsageReportExecutionErrorCode: UsageReportExecutionErrorCodeSchema,
    UsageReportSchedule: UsageReportScheduleSchema,
    UsageReportSubscription: UsageReportSubscriptionSchema,
    UsageReportSubscriptionList: UsageReportSubscriptionListSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDescribeusagereportsubscriptionsModel.DescribeUsageReportSubscriptionsHeaders,
      body: 'DescribeUsageReportSubscriptionsRequest',
      response: {
        200: 'DescribeUsageReportSubscriptionsResult',
        480: 'ResourceNotFoundException',
        481: 'InvalidAccountStatusException',
      },
      detail: {
        tags: [],
        description: 'Retrieves a list that describes one or more usage report subscriptions.',
        operationId: 'DescribeUsageReportSubscriptions',
      },
    },
  )
