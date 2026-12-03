import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  WhatsAppBusinessProfileSchema,
  WhatsAppBusinessProfileResponseSchema,
  WhatsAppBusinessProfileUpdateRequestSchema,
  WhatsAppBusinessProfileUpdateResponseSchema,
  WhatsAppBusinessVerticalSchema,
} from '../../components/schemas'
import { WhatsappBusinessProfileModel } from './model'

export const whatsappBusinessProfile = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessProfile: WhatsAppBusinessProfileSchema,
    WhatsAppBusinessProfileResponse: WhatsAppBusinessProfileResponseSchema,
    WhatsAppBusinessProfileUpdateRequest: WhatsAppBusinessProfileUpdateRequestSchema,
    WhatsAppBusinessProfileUpdateResponse: WhatsAppBusinessProfileUpdateResponseSchema,
    WhatsAppBusinessVertical: WhatsAppBusinessVerticalSchema,
  })
  .get('/:Version/:Phone-Number-ID/whatsapp_business_profile', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WhatsappBusinessProfileModel.getWhatsAppBusinessProfileParams,
    query: WhatsappBusinessProfileModel.getWhatsAppBusinessProfileQuery,
    headers: WhatsappBusinessProfileModel.getWhatsAppBusinessProfileHeaders,
    response: {
      200: 'WhatsAppBusinessProfileResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Profile'],
      summary: 'Get WhatsApp Business Profile',
      description:
        'Retrieve comprehensive information about a WhatsApp Business Profile, including\nbusiness details, contact information, and profile settings.\n\n\n**Use Cases:**\n- Retrieve current business profile information\n- Check business contact details and settings\n- Verify business vertical and website information\n- Get profile picture URL and about section\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBusiness profile information can be cached for moderate periods, but should be\nrefreshed periodically to ensure accuracy.\n',
      operationId: 'getWhatsAppBusinessProfile',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/whatsapp_business_profile', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WhatsappBusinessProfileModel.updateWhatsAppBusinessProfileInformationParams,
    headers: WhatsappBusinessProfileModel.updateWhatsAppBusinessProfileInformationHeaders,
    body: 'WhatsAppBusinessProfileUpdateRequest',
    response: {
      200: 'WhatsAppBusinessProfileUpdateResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Profile'],
      summary: 'Update WhatsApp Business Profile',
      description:
        'Update WhatsApp Business Profile information including business details,\ncontact information, and profile settings.\n\n\n**Use Cases:**\n- Update business description and contact information\n- Modify business address and website information\n- Change business vertical classification\n- Update profile picture using Resumable Upload API\n- Update profile picture and about section\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Profile Picture Updates:**\nTo update the profile picture, first use the Resumable Upload API to obtain a\nprofile_picture_handle, then include it in the request.\n',
      operationId: 'updateWhatsAppBusinessProfileInformation',
      security: [{ bearerAuth: [] }],
    },
  })
