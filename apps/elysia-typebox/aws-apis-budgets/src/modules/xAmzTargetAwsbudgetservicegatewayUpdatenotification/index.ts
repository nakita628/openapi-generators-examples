import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  ComparisonOperatorSchema,
  DuplicateRecordExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  NotificationSchema,
  NotificationStateSchema,
  NotificationThresholdSchema,
  NotificationTypeSchema,
  ThresholdTypeSchema,
  ThrottlingExceptionSchema,
  UpdateNotificationRequestSchema,
  UpdateNotificationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayUpdatenotificationModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayUpdatenotification = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    DuplicateRecordException: DuplicateRecordExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Notification: NotificationSchema,
    NotificationState: NotificationStateSchema,
    NotificationThreshold: NotificationThresholdSchema,
    NotificationType: NotificationTypeSchema,
    ThresholdType: ThresholdTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateNotificationRequest: UpdateNotificationRequestSchema,
    UpdateNotificationResponse: UpdateNotificationResponseSchema,
  })
  .post('/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsbudgetservicegatewayUpdatenotificationModel.UpdateNotificationHeaders,
    body: 'UpdateNotificationRequest',
    response: {
      200: 'UpdateNotificationResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'DuplicateRecordException',
      484: 'AccessDeniedException',
      485: 'ThrottlingException',
    },
    detail: { tags: [], description: 'Updates a notification.', operationId: 'UpdateNotification' },
  })
