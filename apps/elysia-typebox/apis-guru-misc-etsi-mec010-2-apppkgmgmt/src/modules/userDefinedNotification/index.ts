import { Elysia, t } from 'elysia'
import {
  AppDIdSchema,
  AppPkgNotificationTypeSchema,
  AppPkgIdSchema,
  AppPkgNotificationSchema,
  AppPkgNotificationIdSchema,
  AppPkgNotificationLinksSchema,
  LinkTypeSchema,
  ProblemDetailsSchema,
  SubscriptionIdSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { UserDefinedNotificationModel } from './model'

export const userDefinedNotification = new Elysia()
  .model({
    AppDId: AppDIdSchema,
    AppPkgNotificationType: AppPkgNotificationTypeSchema,
    AppPkgId: AppPkgIdSchema,
    AppPkgNotification: AppPkgNotificationSchema,
    AppPkgNotificationId: AppPkgNotificationIdSchema,
    AppPkgNotificationLinks: AppPkgNotificationLinksSchema,
    LinkType: LinkTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
    SubscriptionId: SubscriptionIdSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/user_defined_notification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPkgNotification',
    response: {
      204: t.Void(),
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm-notifications'],
      summary: 'Registers a notification endpoint to notify application package operations',
      description: 'Registers a notification endpoint to notify application package operations',
      operationId: 'app_pkg_notificationPOST',
    },
  })
