import { Elysia } from 'elysia'
import {
  AccountReviewStatusSchema,
  BusinessScheduleSchema,
  BusinessVerificationStatusSchema,
  CursorPagingSchema,
  DCCConfigSchema,
  GraphAPIErrorSchema,
  MessageTemplateSchema,
  OnBehalfOfBusinessInfoSchema,
  OwnershipTypeSchema,
  PhoneNumberSchema,
  SubscribedAppSchema,
  WhatsAppBusinessAccountSchema,
  WhatsAppBusinessAccountsConnectionSchema,
} from '../../components/schemas'
import { OwnedWhatsappBusinessAccountsModel } from './model'

export const ownedWhatsappBusinessAccounts = new Elysia()
  .model({
    AccountReviewStatus: AccountReviewStatusSchema,
    BusinessSchedule: BusinessScheduleSchema,
    BusinessVerificationStatus: BusinessVerificationStatusSchema,
    CursorPaging: CursorPagingSchema,
    DCCConfig: DCCConfigSchema,
    GraphAPIError: GraphAPIErrorSchema,
    MessageTemplate: MessageTemplateSchema,
    OnBehalfOfBusinessInfo: OnBehalfOfBusinessInfoSchema,
    OwnershipType: OwnershipTypeSchema,
    PhoneNumber: PhoneNumberSchema,
    SubscribedApp: SubscribedAppSchema,
    WhatsAppBusinessAccount: WhatsAppBusinessAccountSchema,
    WhatsAppBusinessAccountsConnection: WhatsAppBusinessAccountsConnectionSchema,
  })
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OwnedWhatsappBusinessAccountsModel.getOwnedWhatsAppBusinessAccountsParams,
      query: OwnedWhatsappBusinessAccountsModel.getOwnedWhatsAppBusinessAccountsQuery,
      headers: OwnedWhatsappBusinessAccountsModel.getOwnedWhatsAppBusinessAccountsHeaders,
      response: {
        200: 'WhatsAppBusinessAccountsConnection',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['Owned WhatsApp Business Accounts'],
        summary: 'Get Owned WhatsApp Business Accounts',
        description:
          'Retrieve WhatsApp Business Accounts owned by the specified business. This endpoint\nprovides comprehensive information about all WABAs owned by the business, including\naccount details, configuration, and status information.\n\n**Use Cases:**\n- Retrieve all WhatsApp Business Accounts owned by a business\n- Filter accounts by business type\n- Find specific accounts by ID\n- Monitor business portfolio of WhatsApp Business Accounts\n- Manage account access and permissions across multiple WABAs\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount information can be cached for short periods, but status and configuration\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
        operationId: 'getOwnedWhatsAppBusinessAccounts',
        security: [{ bearerAuth: [] }],
      },
    },
  )
