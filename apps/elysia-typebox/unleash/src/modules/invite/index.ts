import { Elysia, t } from 'elysia'
import { CreateInvitedUserSchemaSchema, UserSchemaSchema } from '../../components/schemas'
import { InviteModel } from './model'

export const invite = new Elysia()
  .model({ CreateInvitedUserSchema: CreateInvitedUserSchemaSchema, UserSchema: UserSchemaSchema })
  .get('/invite/:token/validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: InviteModel.validatePublicSignupTokenParams,
    response: { 200: t.Void(), 400: InviteModel.validatePublicSignupTokenResponse400 },
    detail: {
      tags: ['Public signup tokens'],
      summary: 'Validate signup token',
      description:
        'Check whether the provided public sign-up token exists, has not expired and is enabled',
      operationId: 'validatePublicSignupToken',
    },
  })
  .post('/invite/:token/signup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InviteModel.addPublicSignupTokenUserParams,
    body: 'CreateInvitedUserSchema',
    response: {
      200: 'UserSchema',
      400: InviteModel.addPublicSignupTokenUserResponse400,
      409: InviteModel.addPublicSignupTokenUserResponse409,
    },
    detail: {
      tags: ['Public signup tokens'],
      summary: 'Add a user via a signup token',
      description:
        'Create a user with the viewer root role and link them to the provided signup token',
      operationId: 'addPublicSignupTokenUser',
    },
  })
