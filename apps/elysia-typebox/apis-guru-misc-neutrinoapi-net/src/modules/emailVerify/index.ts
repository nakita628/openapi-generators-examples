import { Elysia } from 'elysia'
import { APIErrorSchema, EmailVerifyResponseSchema } from '../../components/schemas'
import { EmailVerifyModel } from './model'

export const emailVerify = new Elysia()
  .model({ APIError: APIErrorSchema, EmailVerifyResponse: EmailVerifyResponseSchema })
  .get('/email-verify', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailVerifyModel.EmailVerifyQuery,
    response: {
      200: 'EmailVerifyResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Security and Networking'],
      summary: 'Email Verify',
      description: 'SMTP based email address verification',
      operationId: 'EmailVerify',
    },
  })
