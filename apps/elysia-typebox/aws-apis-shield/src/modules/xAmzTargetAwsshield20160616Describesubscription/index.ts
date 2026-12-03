import { Elysia } from 'elysia'
import {
  AutoRenewSchema,
  DescribeSubscriptionRequestSchema,
  DescribeSubscriptionResponseSchema,
  DurationInSecondsSchema,
  InternalErrorExceptionSchema,
  LimitSchema,
  LimitsSchema,
  LongSchema,
  ProactiveEngagementStatusSchema,
  ProtectionGroupArbitraryPatternLimitsSchema,
  ProtectionGroupLimitsSchema,
  ProtectionGroupPatternTypeLimitsSchema,
  ProtectionLimitsSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  SubscriptionSchema,
  SubscriptionLimitsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DescribesubscriptionModel } from './model'

export const xAmzTargetAwsshield20160616Describesubscription = new Elysia()
  .model({
    AutoRenew: AutoRenewSchema,
    DescribeSubscriptionRequest: DescribeSubscriptionRequestSchema,
    DescribeSubscriptionResponse: DescribeSubscriptionResponseSchema,
    DurationInSeconds: DurationInSecondsSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    Limit: LimitSchema,
    Limits: LimitsSchema,
    Long: LongSchema,
    ProactiveEngagementStatus: ProactiveEngagementStatusSchema,
    ProtectionGroupArbitraryPatternLimits: ProtectionGroupArbitraryPatternLimitsSchema,
    ProtectionGroupLimits: ProtectionGroupLimitsSchema,
    ProtectionGroupPatternTypeLimits: ProtectionGroupPatternTypeLimitsSchema,
    ProtectionLimits: ProtectionLimitsSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Subscription: SubscriptionSchema,
    SubscriptionLimits: SubscriptionLimitsSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DescribeSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DescribesubscriptionModel.DescribeSubscriptionHeaders,
    body: 'DescribeSubscriptionRequest',
    response: {
      200: 'DescribeSubscriptionResponse',
      480: 'InternalErrorException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Provides details about the Shield Advanced subscription for an account.',
      operationId: 'DescribeSubscription',
    },
  })
