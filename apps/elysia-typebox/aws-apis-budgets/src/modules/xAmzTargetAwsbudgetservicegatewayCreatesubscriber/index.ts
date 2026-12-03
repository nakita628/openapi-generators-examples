import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  ComparisonOperatorSchema,
  CreateSubscriberRequestSchema,
  CreateSubscriberResponseSchema,
  CreationLimitExceededExceptionSchema,
  DuplicateRecordExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  NotificationSchema,
  NotificationStateSchema,
  NotificationThresholdSchema,
  NotificationTypeSchema,
  SubscriberSchema,
  SubscriberAddressSchema,
  SubscriptionTypeSchema,
  ThresholdTypeSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayCreatesubscriberModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayCreatesubscriber = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    CreateSubscriberRequest: CreateSubscriberRequestSchema,
    CreateSubscriberResponse: CreateSubscriberResponseSchema,
    CreationLimitExceededException: CreationLimitExceededExceptionSchema,
    DuplicateRecordException: DuplicateRecordExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Notification: NotificationSchema,
    NotificationState: NotificationStateSchema,
    NotificationThreshold: NotificationThresholdSchema,
    NotificationType: NotificationTypeSchema,
    Subscriber: SubscriberSchema,
    SubscriberAddress: SubscriberAddressSchema,
    SubscriptionType: SubscriptionTypeSchema,
    ThresholdType: ThresholdTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsbudgetservicegatewayCreatesubscriberModel.CreateSubscriberHeaders,
    body: 'CreateSubscriberRequest',
    response: {
      200: 'CreateSubscriberResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'CreationLimitExceededException',
      483: 'DuplicateRecordException',
      484: 'NotFoundException',
      485: 'AccessDeniedException',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Creates a subscriber. You must create the associated budget and notification before you create the subscriber.',
      operationId: 'CreateSubscriber',
    },
  })
