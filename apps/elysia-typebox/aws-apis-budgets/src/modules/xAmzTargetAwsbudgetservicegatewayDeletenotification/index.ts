import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  ComparisonOperatorSchema,
  DeleteNotificationRequestSchema,
  DeleteNotificationResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  NotificationSchema,
  NotificationStateSchema,
  NotificationThresholdSchema,
  NotificationTypeSchema,
  ThresholdTypeSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayDeletenotificationModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayDeletenotification = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    DeleteNotificationRequest: DeleteNotificationRequestSchema,
    DeleteNotificationResponse: DeleteNotificationResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Notification: NotificationSchema,
    NotificationState: NotificationStateSchema,
    NotificationThreshold: NotificationThresholdSchema,
    NotificationType: NotificationTypeSchema,
    ThresholdType: ThresholdTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsbudgetservicegatewayDeletenotificationModel.DeleteNotificationHeaders,
    body: 'DeleteNotificationRequest',
    response: {
      200: 'DeleteNotificationResponse',
      480: 'InvalidParameterException',
      481: 'InternalErrorException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a notification.</p> <important> <p>Deleting a notification also deletes the subscribers that are associated with the notification.</p> </important>',
      operationId: 'DeleteNotification',
    },
  })
