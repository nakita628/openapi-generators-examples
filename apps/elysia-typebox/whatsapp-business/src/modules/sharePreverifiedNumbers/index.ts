import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  PreVerifiedPhoneNumberShareRequestSchema,
  PreVerifiedPhoneNumberShareResponseSchema,
} from '../../components/schemas'
import { SharePreverifiedNumbersModel } from './model'

export const sharePreverifiedNumbers = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    PreVerifiedPhoneNumberShareRequest: PreVerifiedPhoneNumberShareRequestSchema,
    PreVerifiedPhoneNumberShareResponse: PreVerifiedPhoneNumberShareResponseSchema,
  })
  .post('/:Version/:Business-ID/share_preverified_numbers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SharePreverifiedNumbersModel.sharePreVerifiedPhoneNumberParams,
    headers: SharePreverifiedNumbersModel.sharePreVerifiedPhoneNumberHeaders,
    body: 'PreVerifiedPhoneNumberShareRequest',
    response: {
      200: 'PreVerifiedPhoneNumberShareResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Pre-Verified Phone Number Sharing'],
      summary: 'Share Pre-Verified Phone Number with Another Business',
      description:
        'Share a pre-verified phone number with another business entity, granting specified\npermissions for collaborative WhatsApp Business messaging operations.\n\n\n**Use Cases:**\n- Enable partner businesses to use your pre-verified phone numbers for messaging\n- Share phone number resources between parent and subsidiary businesses\n- Facilitate multi-business WhatsApp integrations with shared phone number access\n- Establish temporary or permanent phone number sharing relationships\n\n\n**Business Logic:**\n- Only businesses with appropriate ownership or sharing rights can share phone numbers\n- Shared phone numbers maintain original ownership while granting usage permissions\n- Multiple businesses can have access to the same phone number with different permission levels\n- Sharing relationships can be time-limited with automatic expiration\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Pre-verified phone number must exist and be accessible to the requesting business\n- Target business must be a valid and accessible business entity\n- Requested permissions must be valid and within the scope of allowed sharing permissions\n- Sharing operation must comply with business relationship and access control policies\n',
      operationId: 'sharePreVerifiedPhoneNumber',
      security: [{ bearerAuth: [] }],
    },
  })
