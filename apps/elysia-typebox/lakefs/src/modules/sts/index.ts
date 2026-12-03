import { Elysia, t } from 'elysia'
import {
  AuthenticationTokenSchema,
  ErrorSchema,
  StsAuthRequestSchema,
} from '../../components/schemas'
import { StsModel } from './model'

export const sts = new Elysia()
  .model({
    AuthenticationToken: AuthenticationTokenSchema,
    Error: ErrorSchema,
    StsAuthRequest: StsAuthRequestSchema,
  })
  .post('/sts/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StsAuthRequest',
    response: {
      200: 'AuthenticationToken',
      400: 'Error',
      401: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['experimental'],
      summary: 'perform a login with STS',
      operationId: 'stsLogin',
    },
  })
