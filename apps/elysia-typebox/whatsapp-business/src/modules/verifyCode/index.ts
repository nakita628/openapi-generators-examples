import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  VerifyCodeRequestSchema,
  VerifyCodeResponseSchema,
} from '../../components/schemas'
import { VerifyCodeModel } from './model'

export const verifyCode = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    VerifyCodeRequest: VerifyCodeRequestSchema,
    VerifyCodeResponse: VerifyCodeResponseSchema,
  })
  .post('/:Version/:Phone-Number-ID/verify_code', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VerifyCodeModel.verifyPhoneNumberCodeParams,
    headers: VerifyCodeModel.verifyPhoneNumberCodeHeaders,
    body: 'VerifyCodeRequest',
    response: {
      200: 'VerifyCodeResponse',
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
      summary: 'Verify Phone Number Verification Code',
      description:
        'Verify a phone number verification code for a WhatsApp Business Account phone number.\nThis endpoint is used to complete the phone number verification process by submitting\nthe verification code received via SMS or voice call.\n\n\n**Use Cases:**\n- Complete phone number verification during initial setup\n- Verify phone number ownership for messaging capabilities\n- Finalize phone number registration process\n- Complete phone number migration verification\n\n\n**Rate Limiting:**\nVerification attempts are rate-limited to prevent abuse. Failed attempts may result\nin temporary blocking. Use appropriate retry logic with exponential backoff.\n\n\n**Security:**\nVerification codes are time-limited (typically 10 minutes) and single-use.\nMultiple failed attempts may trigger additional security measures.\n',
      operationId: 'verifyPhoneNumberCode',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Pre-Verified-Phone-Number-ID/verify_code', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VerifyCodeModel.verifyPreVerifiedPhoneNumberCodeParams,
    headers: VerifyCodeModel.verifyPreVerifiedPhoneNumberCodeHeaders,
    body: 'VerifyCodeRequest',
    response: {
      200: 'VerifyCodeResponse',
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
      summary: 'Verify OTP Code for Pre-Verified Phone Number',
      description:
        'Verify the OTP code received for a pre-verified phone number to complete the\nverification process. This endpoint validates the code and updates the verification\nstatus of the phone number.\n\n\n**Use Cases:**\n- Complete phone number verification during WhatsApp Business onboarding\n- Verify ownership of phone numbers for business messaging\n- Enable phone numbers for WhatsApp Business API usage\n\n\n**Rate Limiting:**\nThis endpoint has specific rate limits to prevent abuse:\n- 125 requests per hour for business use cases\n- Standard Graph API rate limits also apply\n\n\n**Code Validation:**\n- Codes are time-sensitive and expire after a set period\n- Each code can only be used once\n- Invalid or expired codes will result in verification failure\n\n\n**Error Handling:**\n- Invalid codes return 400 Bad Request\n- Expired codes return 422 Unprocessable Entity\n- Rate limit exceeded returns 429 Too Many Requests\n',
      operationId: 'verifyPreVerifiedPhoneNumberCode',
      security: [{ bearerAuth: [] }],
    },
  })
