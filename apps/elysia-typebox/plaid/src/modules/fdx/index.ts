import { Elysia, t } from 'elysia'
import {
  ExtendedRecipientMetadataSchema,
  FDXConsentGrantSchema,
  FDXConsentGrantResourceSchema,
  FDXConsentGrantStatusSchema,
  FDXConsentResourceTypeSchema,
  FDXConsentRevocationSchema,
  FDXConsentRevocationRecordSchema,
  FDXConsentRevocationsSchema,
  FDXContentTypesSchema,
  FDXDataClusterSchema,
  FDXErrorSchema,
  FDXEventStatusSchema,
  FDXHateoasLinkSchema,
  FDXHateoasLinkActionSchema,
  FDXLifecycleEventSchema,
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
  FDXRecipientMetadataSchema,
  FDXTimestampSchema,
  FDXUpdateReasonSchema,
  GetConsentsResponseSchema,
  GetRecipientResponseSchema,
  GetRecipientsResponseSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
} from '../../components/schemas'
import { FdxModel } from './model'

export const fdx = new Elysia()
  .model({
    ExtendedRecipientMetadata: ExtendedRecipientMetadataSchema,
    FDXConsentGrant: FDXConsentGrantSchema,
    FDXConsentGrantResource: FDXConsentGrantResourceSchema,
    FDXConsentGrantStatus: FDXConsentGrantStatusSchema,
    FDXConsentResourceType: FDXConsentResourceTypeSchema,
    FDXConsentRevocation: FDXConsentRevocationSchema,
    FDXConsentRevocationRecord: FDXConsentRevocationRecordSchema,
    FDXConsentRevocations: FDXConsentRevocationsSchema,
    FDXContentTypes: FDXContentTypesSchema,
    FDXDataCluster: FDXDataClusterSchema,
    FDXError: FDXErrorSchema,
    FDXEventStatus: FDXEventStatusSchema,
    FDXHateoasLink: FDXHateoasLinkSchema,
    FDXHateoasLinkAction: FDXHateoasLinkActionSchema,
    FDXLifecycleEvent: FDXLifecycleEventSchema,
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
    FDXRecipientMetadata: FDXRecipientMetadataSchema,
    FDXTimestamp: FDXTimestampSchema,
    FDXUpdateReason: FDXUpdateReasonSchema,
    GetConsentsResponse: GetConsentsResponseSchema,
    GetRecipientResponse: GetRecipientResponseSchema,
    GetRecipientsResponse: GetRecipientsResponseSchema,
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
  .get('/fdx/recipients', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetRecipientsResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Recipients',
      description:
        "Returns metadata for every recipient (application) your customers have connected to via Plaid's App Directory.",
      operationId: 'getRecipients',
    },
  })
  .get('/fdx/consents', ({ query }) => { throw new Error('Not implemented') }, {
    query: FdxModel.fdxConsentsListQuery,
    response: { 200: 'GetConsentsResponse', default: 'FDXError' },
    detail: {
      tags: ['plaid'],
      summary: 'List FDX consent grants for a customer',
      description:
        'Returns zero or more consent grants associated with the given data provider customer, optionally filtered by status.',
      operationId: 'fdxConsentsList',
    },
  })
  .get('/fdx/consents/:consentId/revocation', ({ params }) => { throw new Error('Not implemented') }, {
    params: FdxModel.fdxConsentsRevocationGetParams,
    response: { 200: 'FDXConsentRevocations', default: 'FDXError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve FDX consent grant revocation records',
      description: 'Returns the revocation history of a consent grant.',
      operationId: 'fdxConsentsRevocationGet',
    },
  })
  .put('/fdx/consents/:consentId/revocation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FdxModel.fdxConsentsRevokeParams,
    body: 'FDXConsentRevocation',
    response: { 204: t.Void(), default: 'FDXError' },
    detail: {
      tags: ['plaid'],
      summary: 'Revoke FDX consent grant',
      description:
        "Revokes a consent grant, ending the data recipient's ongoing access to the customer's data.",
      operationId: 'fdxConsentsRevoke',
    },
  })
  .get('/fdx/consents/:consentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FdxModel.fdxConsentsGetParams,
    response: { 200: 'FDXConsentGrant', default: 'FDXError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get FDX consent grant',
      description: 'Returns a consent grant by its identifier.',
      operationId: 'fdxConsentsGet',
    },
  })
  .get('/fdx/recipient/:recipientId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FdxModel.getRecipientParams,
    headers: FdxModel.getRecipientHeaders,
    response: { 200: 'GetRecipientResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Recipient',
      description:
        'Returns metadata for a single recipient (application), identified by `recipientId`.',
      operationId: 'getRecipient',
    },
  })
