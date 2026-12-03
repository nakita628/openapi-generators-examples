import { Elysia } from 'elysia'
import {
  SiteVerificationWebResourceGettokenRequestSchema,
  SiteVerificationWebResourceGettokenResponseSchema,
} from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({
    SiteVerificationWebResourceGettokenRequest: SiteVerificationWebResourceGettokenRequestSchema,
    SiteVerificationWebResourceGettokenResponse: SiteVerificationWebResourceGettokenResponseSchema,
  })
  .post('/token', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TokenModel.siteVerificationWebResourceGetTokenQuery,
    body: 'SiteVerificationWebResourceGettokenRequest',
    response: { 200: 'SiteVerificationWebResourceGettokenResponse' },
    detail: {
      tags: ['webResource'],
      description: 'Get a verification token for placing on a website or domain.',
      operationId: 'siteVerification.webResource.getToken',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification.verify_only'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification.verify_only'],
        },
      ],
    },
  })
