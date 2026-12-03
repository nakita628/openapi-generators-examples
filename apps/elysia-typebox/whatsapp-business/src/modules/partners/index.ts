import { Elysia } from 'elysia'
import {
  BusinessPartnerSchema,
  CursorPagingSchema,
  GraphAPIErrorSchema,
  WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
} from '../../components/schemas'
import { PartnersModel } from './model'

export const partners = new Elysia()
  .model({
    BusinessPartner: BusinessPartnerSchema,
    CursorPaging: CursorPagingSchema,
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse:
      WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
  })
  .get('/:Version/:Pre-Verified-Phone-Number-ID/partners', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PartnersModel.getPreVerifiedPhoneNumberPartnersParams,
    query: PartnersModel.getPreVerifiedPhoneNumberPartnersQuery,
    headers: PartnersModel.getPreVerifiedPhoneNumberPartnersHeaders,
    response: {
      200: 'WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Pre-Verified Phone Number Partners'],
      summary: 'Get Pre-Verified Phone Number Partners',
      description:
        'Retrieve the list of partner businesses that have been granted access to a specific\nWhatsApp Business Pre-Verified Phone Number.\n\n\n**Use Cases:**\n- Monitor partner business relationships and access permissions\n- Verify which businesses have access to shared pre-verified phone numbers\n- Retrieve partner business information for operational purposes\n- Validate partnership configurations before business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nPartner information can be cached for moderate periods, but partnership relationships\nmay change. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getPreVerifiedPhoneNumberPartners',
      security: [{ bearerAuth: [] }],
    },
  })
