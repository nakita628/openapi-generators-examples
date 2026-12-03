import { Elysia } from 'elysia'
import {
  CursorPagingSchema,
  GraphAPIErrorSchema,
  PhoneNumberAvailabilityStatusSchema,
  PhoneNumberVerificationStatusSchema,
  PreVerifiedPhoneNumberSchema,
  PreVerifiedPhoneNumbersResponseSchema,
  WhatsAppBusinessFeatureSchema,
} from '../../components/schemas'
import { PreverifiedNumbersModel } from './model'

export const preverifiedNumbers = new Elysia()
  .model({
    CursorPaging: CursorPagingSchema,
    GraphAPIError: GraphAPIErrorSchema,
    PhoneNumberAvailabilityStatus: PhoneNumberAvailabilityStatusSchema,
    PhoneNumberVerificationStatus: PhoneNumberVerificationStatusSchema,
    PreVerifiedPhoneNumber: PreVerifiedPhoneNumberSchema,
    PreVerifiedPhoneNumbersResponse: PreVerifiedPhoneNumbersResponseSchema,
    WhatsAppBusinessFeature: WhatsAppBusinessFeatureSchema,
  })
  .get('/:Version/:Business-ID/preverified_numbers', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PreverifiedNumbersModel.getPreVerifiedPhoneNumbersParams,
    query: PreverifiedNumbersModel.getPreVerifiedPhoneNumbersQuery,
    headers: PreverifiedNumbersModel.getPreVerifiedPhoneNumbersHeaders,
    response: {
      200: 'PreVerifiedPhoneNumbersResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Pre-Verified Phone Numbers'],
      summary: 'Get Pre-Verified Phone Numbers',
      description:
        'Retrieve pre-verified phone numbers available for use with the specified business.\nThis endpoint provides information about phone numbers that have been pre-verified\nand are ready for immediate use with WhatsApp Business messaging operations.\n\n**Use Cases:**\n- Retrieve available pre-verified phone numbers for business messaging setup\n- Check verification status and availability of phone numbers\n- Monitor pre-verified phone number inventory\n- Validate phone number options before WhatsApp Business Account configuration\n- Facilitate quick business messaging setup with pre-verified numbers\n\n**Filtering and Pagination:**\n- Results can be filtered by verification status, availability, and country\n- Cursor-based pagination is supported for large result sets\n- Default page size is 25 items, maximum is 100 items per page\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPhone number information can be cached for short periods, but availability status\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getPreVerifiedPhoneNumbers',
      security: [{ bearerAuth: [] }],
    },
  })
