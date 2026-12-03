import { Elysia } from 'elysia'
import {
  ErrorSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  UserSchemaSchema,
} from '../../components/schemas'
import { InviteModel } from './model'

export const invite = new Elysia()
  .model({
    ErrorSchema: ErrorSchemaSchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    UserSchema: UserSchemaSchema,
  })
  .post('/invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: InviteModel.postInviteBody,
    response: { 200: 'UserSchema', 400: 'ErrorSchema', 422: 'ErrorSchema' },
    detail: {
      tags: ['admin'],
      summary: 'Invite a user by email.',
      description:
        'Sends an invitation email which contains a link that allows the user to sign-in.\n',
      operationId: 'postInvite',
      security: [{ APIKeyAuth: [] }],
    },
  })
