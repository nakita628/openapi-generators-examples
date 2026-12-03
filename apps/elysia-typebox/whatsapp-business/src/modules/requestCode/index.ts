import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  RequestCodeRequestSchema,
  RequestCodeResponseSchema,
} from '../../components/schemas'
import { RequestCodeModel } from './model'

export const requestCode = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    RequestCodeRequest: RequestCodeRequestSchema,
    RequestCodeResponse: RequestCodeResponseSchema,
  })
  .post('/:Version/:Phone-Number-ID/request_code', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RequestCodeModel.requestVerificationCodeParams,
    headers: RequestCodeModel.requestVerificationCodeHeaders,
    body: 'RequestCodeRequest',
    response: {
      200: 'RequestCodeResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Number Verification'],
      summary: 'Request Phone Number Verification Code',
      description:
        'Request a verification code for a WhatsApp Business phone number via SMS or voice call.\nThis is the first step in the phone number verification process.\n\n\n**Use Cases:**\n- Initial verification of newly added phone numbers\n- Re-verification when phone number status requires it\n- Switching between SMS and voice verification methods\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Additional rate limiting may be enforced\nfor verification code requests to prevent abuse.\n\n**Security:**\nVerification codes are sent only to the registered phone number and expire\nafter a short time period. Multiple failed attempts may result in temporary blocking.\n',
      operationId: 'requestVerificationCode',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Pre-Verified-Phone-Number-ID/request_code', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RequestCodeModel.requestPreVerifiedPhoneNumberCodeParams,
    headers: RequestCodeModel.requestPreVerifiedPhoneNumberCodeHeaders,
    body: 'RequestCodeRequest',
    response: {
      200: 'RequestCodeResponse',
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
      summary: 'Request Verification Code for Pre-Verified Phone Number',
      description:
        'Request a verification code for a pre-verified phone number via SMS or voice call.\nThis is part of the WhatsApp Business Account onboarding process where pre-approved\nphone numbers must be verified before they can be used for messaging.\n\n\n**Process Flow:**\n1. Call this endpoint to request a verification code\n2. User receives code via SMS or voice call\n3. Use the verify_code endpoint to complete verification\n4. Phone number becomes active for messaging\n\n\n**Rate Limiting:**\n- Limited number of code requests per phone number per time period\n- Exponential backoff recommended for retry attempts\n- Voice calls may have additional restrictions\n\n\n**Language Support:**\nVerification messages are sent in the specified language when available.\nFalls back to English (en_US) if the requested language is not supported.\n\n\n**Security Considerations:**\n- Codes expire after a short time period\n- Limited number of verification attempts allowed\n- Phone number must be pre-verified and owned by requesting business\n',
      operationId: 'requestPreVerifiedPhoneNumberCode',
      security: [{ bearerAuth: [] }],
    },
  })
