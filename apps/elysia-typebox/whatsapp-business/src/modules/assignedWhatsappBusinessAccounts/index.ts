import { Elysia } from 'elysia'
import {
  AssignedAccountsResponseSchema,
  AssignedWhatsAppBusinessAccountSchema,
  GraphAPIErrorSchema,
  PagingInfoSchema,
  PhoneNumberInfoSchema,
  WhatsAppBusinessAccountPermissionSchema,
  WhatsAppBusinessAccountStatusSchema,
} from '../../components/schemas'
import { AssignedWhatsappBusinessAccountsModel } from './model'

export const assignedWhatsappBusinessAccounts = new Elysia()
  .model({
    AssignedAccountsResponse: AssignedAccountsResponseSchema,
    AssignedWhatsAppBusinessAccount: AssignedWhatsAppBusinessAccountSchema,
    GraphAPIError: GraphAPIErrorSchema,
    PagingInfo: PagingInfoSchema,
    PhoneNumberInfo: PhoneNumberInfoSchema,
    WhatsAppBusinessAccountPermission: WhatsAppBusinessAccountPermissionSchema,
    WhatsAppBusinessAccountStatus: WhatsAppBusinessAccountStatusSchema,
  })
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AssignedWhatsappBusinessAccountsModel.getAssignedWhatsAppBusinessAccountsParams,
      query: AssignedWhatsappBusinessAccountsModel.getAssignedWhatsAppBusinessAccountsQuery,
      headers: AssignedWhatsappBusinessAccountsModel.getAssignedWhatsAppBusinessAccountsHeaders,
      response: {
        200: 'AssignedAccountsResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['Assigned WhatsApp Business Accounts'],
        summary: 'Get Assigned WhatsApp Business Accounts',
        description:
          'Retrieve WhatsApp Business Accounts that have been assigned to a specific user.\nThis endpoint provides information about account assignments, permissions, and\ncurrent status corresponding to the GraphAssignedWhatsAppBusinessAccountsEdge node.\n\n\n**Use Cases:**\n- Retrieve all WhatsApp Business Accounts assigned to a user\n- Check user permissions for specific accounts\n- Monitor account assignment status and changes\n- Validate user access before performing business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nAssignment information can be cached for short periods, but permissions and status\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
        operationId: 'getAssignedWhatsAppBusinessAccounts',
        security: [{ bearerAuth: [] }],
      },
    },
  )
