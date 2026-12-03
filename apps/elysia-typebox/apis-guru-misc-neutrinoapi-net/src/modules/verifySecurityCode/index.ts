import { Elysia } from 'elysia'
import { APIErrorSchema, VerifySecurityCodeResponseSchema } from '../../components/schemas'
import { VerifySecurityCodeModel } from './model'

export const verifySecurityCode = new Elysia()
  .model({ APIError: APIErrorSchema, VerifySecurityCodeResponse: VerifySecurityCodeResponseSchema })
  .get('/verify-security-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: VerifySecurityCodeModel.VerifySecurityCodeQuery,
    response: {
      200: 'VerifySecurityCodeResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Telephony'],
      summary: 'Verify Security Code',
      description: 'Check if a security code sent via SMS Verify or Phone Verify is valid',
      operationId: 'VerifySecurityCode',
    },
  })
