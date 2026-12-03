import { Elysia } from 'elysia'
import {
  CursorPagingSchema,
  GraphAPIErrorSchema,
  PhoneNumberCreateRequestSchema,
  PhoneNumberCreateResponseSchema,
  WhatsAppBusinessAccountHostPlatformSchema,
  WhatsAppBusinessAccountPhoneNumberSchema,
  WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
  WhatsAppBusinessSandboxEligibilitySchema,
  WhatsAppBusinessUnifiedCertStatusSchema,
  WhatsAppCodeVerificationStatusSchema,
  WhatsAppPhoneNumberQualityRatingSchema,
  WhatsAppPhoneNumberStatusSchema,
} from '../../components/schemas'
import { PhoneNumbersModel } from './model'

export const phoneNumbers = new Elysia()
  .model({
    CursorPaging: CursorPagingSchema,
    GraphAPIError: GraphAPIErrorSchema,
    PhoneNumberCreateRequest: PhoneNumberCreateRequestSchema,
    PhoneNumberCreateResponse: PhoneNumberCreateResponseSchema,
    WhatsAppBusinessAccountHostPlatform: WhatsAppBusinessAccountHostPlatformSchema,
    WhatsAppBusinessAccountPhoneNumber: WhatsAppBusinessAccountPhoneNumberSchema,
    WhatsAppBusinessAccountPhoneNumbersConnection:
      WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
    WhatsAppBusinessSandboxEligibility: WhatsAppBusinessSandboxEligibilitySchema,
    WhatsAppBusinessUnifiedCertStatus: WhatsAppBusinessUnifiedCertStatusSchema,
    WhatsAppCodeVerificationStatus: WhatsAppCodeVerificationStatusSchema,
    WhatsAppPhoneNumberQualityRating: WhatsAppPhoneNumberQualityRatingSchema,
    WhatsAppPhoneNumberStatus: WhatsAppPhoneNumberStatusSchema,
  })
  .get('/:Version/:WABA-ID/phone_numbers', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.getWhatsAppBusinessAccountPhoneNumbersParams,
    query: PhoneNumbersModel.getWhatsAppBusinessAccountPhoneNumbersQuery,
    headers: PhoneNumbersModel.getWhatsAppBusinessAccountPhoneNumbersHeaders,
    response: {
      200: 'WhatsAppBusinessAccountPhoneNumbersConnection',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Number Management'],
      summary: 'Get WhatsApp Business Account Phone Numbers',
      description:
        'Retrieve all phone numbers associated with a WhatsApp Business Account, including their\nstatus, verification details, and configuration information.\n\n**Use Cases:**\n- List all phone numbers in a WhatsApp Business Account\n- Monitor phone number status and verification progress\n- Check phone number quality ratings and messaging limits\n- Retrieve phone number configuration details\n\n**Filtering:**\nYou can filter results using the `filtering` parameter with JSON-encoded filter conditions.\nSupported filters include account_mode, messaging_limit_tier, and is_official_business_account.\n\n**Sorting:**\nResults can be sorted by creation_time or last_onboarded_time in ascending or descending order.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPhone number data can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountPhoneNumbers',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WABA-ID/phone_numbers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.createWhatsAppBusinessAccountPhoneNumberParams,
    headers: PhoneNumbersModel.createWhatsAppBusinessAccountPhoneNumberHeaders,
    body: 'PhoneNumberCreateRequest',
    response: {
      200: 'PhoneNumberCreateResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      409: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Number Management'],
      summary: 'Create WhatsApp Business Account Phone Number',
      description:
        'Create a new phone number registration within a WhatsApp Business Account. This endpoint\ninitiates the phone number onboarding process, including verification and business name approval.\n\n**Use Cases:**\n- Add new phone numbers to a WhatsApp Business Account\n- Migrate phone numbers from on-premises to Cloud API\n- Register pre-verified phone numbers for BSP scenarios\n- Initiate phone number verification and business name approval process\n\n**Prerequisites:**\n- WhatsApp Business Account must have available phone number slots\n- Phone number must not be already registered with WhatsApp Business\n- Business must meet WhatsApp Business API requirements\n- Appropriate permissions and app review completion\n\n**Process Flow:**\n1. Submit phone number and business name for registration\n2. Phone number verification code will be sent (if not pre-verified)\n3. Business name will be submitted for review\n4. Monitor status through GET endpoint until approval\n\n**Rate Limiting:**\nPhone number creation is subject to strict rate limits to prevent abuse.\nStandard Graph API rate limits also apply.\n\n**Migration Support:**\nSet migrate_phone_number=true when migrating from on-premises API to Cloud API.\nAdditional validation and migration-specific logic will be applied.\n',
      operationId: 'createWhatsAppBusinessAccountPhoneNumber',
      security: [{ bearerAuth: [] }],
    },
  })
