import { Elysia, t } from 'elysia'
import { InvalidTokenSchema } from '../../components/schemas'
import { VerifypasswordchangeModel } from './model'

export const verifypasswordchange = new Elysia()
  .model({ InvalidToken: InvalidTokenSchema })
  .post('/verifyPasswordChange', ({ body }) => { throw new Error('Not implemented') }, {
    body: VerifypasswordchangeModel.postVerifyPasswordChangeBody,
    response: { 200: t.Void(), 401: 'InvalidToken' },
    detail: {
      tags: ['Passwords'],
      summary: 'Used for resetting your password when you forgot it',
      description:
        'Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n',
      operationId: 'postVerifyPasswordChange',
    },
  })
