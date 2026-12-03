import { Elysia, t } from 'elysia'
import {
  FDXContentTypesSchema,
  FDXFiAttributeSchema,
  FDXHateoasLinkSchema,
  FDXHateoasLinkActionSchema,
  FDXNotificationSchema,
  FDXNotificationCategorySchema,
  FDXNotificationPayloadSchema,
  FDXNotificationPayloadIdTypeSchema,
  FDXNotificationPrioritySchema,
  FDXNotificationSeveritySchema,
  FDXNotificationTypeSchema,
  FDXPartySchema,
  FDXPartyRegistrySchema,
  FDXPartyTypeSchema,
  FDXTimestampSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
} from '../../components/schemas'
import { FdxModel } from './model'

export const fdx = new Elysia()
  .model({
    FDXContentTypes: FDXContentTypesSchema,
    FDXFiAttribute: FDXFiAttributeSchema,
    FDXHateoasLink: FDXHateoasLinkSchema,
    FDXHateoasLinkAction: FDXHateoasLinkActionSchema,
    FDXNotification: FDXNotificationSchema,
    FDXNotificationCategory: FDXNotificationCategorySchema,
    FDXNotificationPayload: FDXNotificationPayloadSchema,
    FDXNotificationPayloadIdType: FDXNotificationPayloadIdTypeSchema,
    FDXNotificationPriority: FDXNotificationPrioritySchema,
    FDXNotificationSeverity: FDXNotificationSeveritySchema,
    FDXNotificationType: FDXNotificationTypeSchema,
    FDXParty: FDXPartySchema,
    FDXPartyRegistry: FDXPartyRegistrySchema,
    FDXPartyType: FDXPartyTypeSchema,
    FDXTimestamp: FDXTimestampSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
  })
  .post('/fdx/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FDXNotification',
    response: { 200: t.Void(), default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Webhook receiver for fdx notifications',
      description: 'A generic webhook receiver endpoint for FDX Event Notifications',
      operationId: 'fdxNotifications',
    },
  })
