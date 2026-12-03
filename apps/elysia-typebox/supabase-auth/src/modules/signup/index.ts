import { Elysia } from 'elysia'
import {
  AccessTokenResponseSchemaSchema,
  ErrorSchemaSchema,
  GoTrueSecuritySchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'
import { SignupModel } from './model'

export const signup = new Elysia()
  .model({
    AccessTokenResponseSchema: AccessTokenResponseSchemaSchema,
    ErrorSchema: ErrorSchemaSchema,
    GoTrueSecurity: GoTrueSecuritySchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    UserSchema: UserSchemaSchema,
  })
  .post('/signup', ({ body }) => { throw new Error('Not implemented') }, {
    body: SignupModel.postSignupBody,
    response: {
      200: SignupModel.postSignupResponse200,
      400: 'ErrorSchema',
      429: SignupModel.postSignupResponse429,
    },
    detail: {
      tags: ['auth'],
      summary: 'Signs a user up.',
      description: 'Creates a new user.\n',
      operationId: 'postSignup',
      security: [{ APIKeyAuth: [] }],
    },
  })
