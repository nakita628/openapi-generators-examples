import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  LensAliasSchema,
  LensArnSchema,
  LensUpgradeSummarySchema,
  LensVersionSchema,
  ListNotificationsOutputSchema,
  NextTokenSchema,
  NotificationSummariesSchema,
  NotificationSummarySchema,
  NotificationTypeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  WorkloadIdSchema,
  WorkloadNameSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    LensAlias: LensAliasSchema,
    LensArn: LensArnSchema,
    LensUpgradeSummary: LensUpgradeSummarySchema,
    LensVersion: LensVersionSchema,
    ListNotificationsOutput: ListNotificationsOutputSchema,
    NextToken: NextTokenSchema,
    NotificationSummaries: NotificationSummariesSchema,
    NotificationSummary: NotificationSummarySchema,
    NotificationType: NotificationTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    WorkloadId: WorkloadIdSchema,
    WorkloadName: WorkloadNameSchema,
  })
  .post('/notifications', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.ListNotificationsQuery,
    headers: NotificationsModel.ListNotificationsHeaders,
    body: NotificationsModel.ListNotificationsBody,
    response: {
      200: 'ListNotificationsOutput',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
    },
    detail: { tags: [], description: 'List lens notifications.', operationId: 'ListNotifications' },
  })
