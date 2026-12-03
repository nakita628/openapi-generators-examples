import { Elysia } from 'elysia'
import {
  DeleteUsageReportSubscriptionRequestSchema,
  DeleteUsageReportSubscriptionResultSchema,
  InvalidAccountStatusExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeleteusagereportsubscriptionModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeleteusagereportsubscription = new Elysia()
  .model({
    DeleteUsageReportSubscriptionRequest: DeleteUsageReportSubscriptionRequestSchema,
    DeleteUsageReportSubscriptionResult: DeleteUsageReportSubscriptionResultSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDeleteusagereportsubscriptionModel.DeleteUsageReportSubscriptionHeaders,
      body: 'DeleteUsageReportSubscriptionRequest',
      response: {
        200: 'DeleteUsageReportSubscriptionResult',
        480: 'InvalidAccountStatusException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Disables usage report generation.',
        operationId: 'DeleteUsageReportSubscription',
      },
    },
  )
