import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  ComparisonOperatorSchema,
  DescribeNotificationsForBudgetRequestSchema,
  DescribeNotificationsForBudgetResponseSchema,
  ExpiredNextTokenExceptionSchema,
  GenericStringSchema,
  InternalErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MaxResultsSchema,
  NotFoundExceptionSchema,
  NotificationSchema,
  NotificationStateSchema,
  NotificationThresholdSchema,
  NotificationTypeSchema,
  NotificationsSchema,
  ThresholdTypeSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudgetModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudget = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    DescribeNotificationsForBudgetRequest: DescribeNotificationsForBudgetRequestSchema,
    DescribeNotificationsForBudgetResponse: DescribeNotificationsForBudgetResponseSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    GenericString: GenericStringSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MaxResults: MaxResultsSchema,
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
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudgetModel.DescribeNotificationsForBudgetQuery,
      headers:
        XAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudgetModel.DescribeNotificationsForBudgetHeaders,
      body: 'DescribeNotificationsForBudgetRequest',
      response: {
        200: 'DescribeNotificationsForBudgetResponse',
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
        description: 'Lists the notifications that are associated with a budget.',
        operationId: 'DescribeNotificationsForBudget',
      },
    },
  )
