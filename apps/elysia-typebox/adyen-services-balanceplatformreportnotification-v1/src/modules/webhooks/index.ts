import { Elysia } from 'elysia'
import {
  BalancePlatformNotificationResponseSchema,
  ReportNotificationDataSchema,
  ReportNotificationRequestSchema,
  ResourceReferenceSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    ReportNotificationData: ReportNotificationDataSchema,
    ReportNotificationRequest: ReportNotificationRequestSchema,
    ResourceReference: ResourceReferenceSchema,
  })
  .post('/webhooks/balancePlatform.report.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Report generated',
      description:
        'Adyen sends this webhook after a report is generated and ready to be downloaded. The webhook contains the URL at which the report can be downloaded.\n\nBefore you download reports, ask your Adyen contact for your report credentials. You must use your credentials to authenticate your GET request.',
      operationId: 'post-balancePlatform.report.created',
      security: [{ BasicAuth: [] }],
    },
  })
