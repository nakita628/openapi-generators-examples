import { Elysia } from 'elysia'
import {
  AccountReviewStatusSchema,
  BusinessScheduleSchema,
  BusinessVerificationStatusSchema,
  ClientWhatsAppBusinessAccountsResponseSchema,
  CursorPagingSchema,
  DCCConfigSchema,
  GraphAPIErrorSchema,
  MessageTemplateSchema,
  OnBehalfOfBusinessInfoSchema,
  OwnershipTypeSchema,
  PhoneNumberSchema,
  SubscribedAppSchema,
  WhatsAppBusinessAccountSchema,
} from '../../components/schemas'
import { ClientWhatsappBusinessAccountsModel } from './model'

export const clientWhatsappBusinessAccounts = new Elysia()
  .model({
    AccountReviewStatus: AccountReviewStatusSchema,
    BusinessSchedule: BusinessScheduleSchema,
    BusinessVerificationStatus: BusinessVerificationStatusSchema,
    ClientWhatsAppBusinessAccountsResponse: ClientWhatsAppBusinessAccountsResponseSchema,
    CursorPaging: CursorPagingSchema,
    DCCConfig: DCCConfigSchema,
    GraphAPIError: GraphAPIErrorSchema,
    MessageTemplate: MessageTemplateSchema,
    OnBehalfOfBusinessInfo: OnBehalfOfBusinessInfoSchema,
    OwnershipType: OwnershipTypeSchema,
    PhoneNumber: PhoneNumberSchema,
    SubscribedApp: SubscribedAppSchema,
    WhatsAppBusinessAccount: WhatsAppBusinessAccountSchema,
  })
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ClientWhatsappBusinessAccountsModel.getClientWhatsAppBusinessAccountsParams,
      query: ClientWhatsappBusinessAccountsModel.getClientWhatsAppBusinessAccountsQuery,
      headers: ClientWhatsappBusinessAccountsModel.getClientWhatsAppBusinessAccountsHeaders,
      response: {
        200: 'ClientWhatsAppBusinessAccountsResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['Client WhatsApp Business Accounts'],
        summary: 'Get Client WhatsApp Business Accounts',
        description:
          'Retrieve a list of WhatsApp Business Accounts that have been shared with the specified business.\n\n\n**Use Cases:**\n- Monitor shared WABA relationships and permissions\n- Verify WABA configuration and status information\n- Retrieve WABA details for business integrations\n- Manage multi-business WhatsApp messaging setups\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nWABA information can be cached for moderate periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
        operationId: 'getClientWhatsAppBusinessAccounts',
        security: [{ bearerAuth: [] }],
      },
    },
  )
