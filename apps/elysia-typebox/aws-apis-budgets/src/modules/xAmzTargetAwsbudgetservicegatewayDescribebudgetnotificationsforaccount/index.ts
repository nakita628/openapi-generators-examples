import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  BudgetNotificationsForAccountSchema,
  BudgetNotificationsForAccountListSchema,
  ComparisonOperatorSchema,
  DescribeBudgetNotificationsForAccountRequestSchema,
  DescribeBudgetNotificationsForAccountResponseSchema,
  ExpiredNextTokenExceptionSchema,
  GenericStringSchema,
  InternalErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MaxResultsBudgetNotificationsSchema,
  NotFoundExceptionSchema,
  NotificationSchema,
  NotificationStateSchema,
  NotificationThresholdSchema,
  NotificationTypeSchema,
  NotificationsSchema,
  ThresholdTypeSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccountModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccount = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    BudgetNotificationsForAccount: BudgetNotificationsForAccountSchema,
    BudgetNotificationsForAccountList: BudgetNotificationsForAccountListSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    DescribeBudgetNotificationsForAccountRequest:
      DescribeBudgetNotificationsForAccountRequestSchema,
    DescribeBudgetNotificationsForAccountResponse:
      DescribeBudgetNotificationsForAccountResponseSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    GenericString: GenericStringSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MaxResultsBudgetNotifications: MaxResultsBudgetNotificationsSchema,
    NotFoundException: NotFoundExceptionSchema,
    Notification: NotificationSchema,
    NotificationState: NotificationStateSchema,
    NotificationThreshold: NotificationThresholdSchema,
    NotificationType: NotificationTypeSchema,
    Notifications: NotificationsSchema,
    ThresholdType: ThresholdTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccountModel.DescribeBudgetNotificationsForAccountQuery,
      headers:
        XAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccountModel.DescribeBudgetNotificationsForAccountHeaders,
      body: 'DescribeBudgetNotificationsForAccountRequest',
      response: {
        200: 'DescribeBudgetNotificationsForAccountResponse',
        480: 'InternalErrorException',
        481: 'InvalidParameterException',
        482: 'NotFoundException',
        483: 'InvalidNextTokenException',
        484: 'ExpiredNextTokenException',
        485: 'AccessDeniedException',
        486: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          ' Lists the budget names and notifications that are associated with an account. ',
        operationId: 'DescribeBudgetNotificationsForAccount',
      },
    },
  )
