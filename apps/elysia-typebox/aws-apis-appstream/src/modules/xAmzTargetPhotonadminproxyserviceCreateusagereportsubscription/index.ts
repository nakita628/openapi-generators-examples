import { Elysia } from 'elysia'
import {
  CreateUsageReportSubscriptionRequestSchema,
  CreateUsageReportSubscriptionResultSchema,
  InvalidAccountStatusExceptionSchema,
  InvalidRoleExceptionSchema,
  LimitExceededExceptionSchema,
  StringSchema,
  UsageReportScheduleSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreateusagereportsubscriptionModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreateusagereportsubscription = new Elysia()
  .model({
    CreateUsageReportSubscriptionRequest: CreateUsageReportSubscriptionRequestSchema,
    CreateUsageReportSubscriptionResult: CreateUsageReportSubscriptionResultSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    String: StringSchema,
    UsageReportSchedule: UsageReportScheduleSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceCreateusagereportsubscriptionModel.CreateUsageReportSubscriptionHeaders,
      body: 'CreateUsageReportSubscriptionRequest',
      response: {
        200: 'CreateUsageReportSubscriptionResult',
        480: 'InvalidRoleException',
        481: 'InvalidAccountStatusException',
        482: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Creates a usage report subscription. Usage reports are generated daily.',
        operationId: 'CreateUsageReportSubscription',
      },
    },
  )
