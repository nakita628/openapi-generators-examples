import { Elysia, t } from 'elysia'
import {
  AccessTokenResponseSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'
import { VerifyModel } from './model'

export const verify = new Elysia()
  .model({
    AccessTokenResponseSchema: AccessTokenResponseSchemaSchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    UserSchema: UserSchemaSchema,
  })
  .get('/verify', ({ query }) => { throw new Error('Not implemented') }, {
    query: VerifyModel.getVerifyQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['auth'],
      summary:
        'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
      operationId: 'getVerify',
      security: [{ APIKeyAuth: [] }],
    },
  })
  .post('/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: VerifyModel.postVerifyBody,
    response: { 200: 'AccessTokenResponseSchema', 429: VerifyModel.postVerifyResponse429 },
    detail: {
      tags: ['auth'],
      summary: 'Authenticate by verifying the possession of a one-time token.',
      operationId: 'postVerify',
      security: [{ APIKeyAuth: [] }],
    },
  })
