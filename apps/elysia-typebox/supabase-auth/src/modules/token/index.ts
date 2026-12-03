import { Elysia } from 'elysia'
import {
  AccessTokenResponseSchemaSchema,
  ErrorSchemaSchema,
  GoTrueSecuritySchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({
    AccessTokenResponseSchema: AccessTokenResponseSchemaSchema,
    ErrorSchema: ErrorSchemaSchema,
    GoTrueSecurity: GoTrueSecuritySchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    UserSchema: UserSchemaSchema,
  })
  .post('/token', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TokenModel.postTokenQuery,
    body: TokenModel.postTokenBody,
    response: {
      200: 'AccessTokenResponseSchema',
      400: 'ErrorSchema',
      401: 'ErrorSchema',
      403: 'ErrorSchema',
      429: TokenModel.postTokenResponse429,
      500: 'ErrorSchema',
    },
    detail: {
      tags: ['auth'],
      summary: 'Issues access and refresh tokens based on grant type.',
      operationId: 'postToken',
      security: [{ APIKeyAuth: [] }],
    },
  })
