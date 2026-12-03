import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  ComparisonOperatorSchema,
  DeleteSubscriberRequestSchema,
  DeleteSubscriberResponseSchema,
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
import { XAmzTargetAwsbudgetservicegatewayDeletesubscriberModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayDeletesubscriber = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    DeleteSubscriberRequest: DeleteSubscriberRequestSchema,
    DeleteSubscriberResponse: DeleteSubscriberResponseSchema,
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
  .post('/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsbudgetservicegatewayDeletesubscriberModel.DeleteSubscriberHeaders,
    body: 'DeleteSubscriberRequest',
    response: {
      200: 'DeleteSubscriberResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a subscriber.</p> <important> <p>Deleting the last subscriber to a notification also deletes the notification.</p> </important>',
      operationId: 'DeleteSubscriber',
    },
  })
