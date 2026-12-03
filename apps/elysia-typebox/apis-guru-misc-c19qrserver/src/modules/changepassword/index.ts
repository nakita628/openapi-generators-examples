import { Elysia, t } from 'elysia'
import { InvalidTokenSchema } from '../../components/schemas'
import { ChangepasswordModel } from './model'

export const changepassword = new Elysia()
  .model({ InvalidToken: InvalidTokenSchema })
  .post('/changePassword', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChangepasswordModel.postChangePasswordBody,
    response: { 200: t.Void(), 401: 'InvalidToken' },
    detail: {
      tags: ['Passwords'],
      summary: 'Used for changing your password',
      description: 'Pass in your old password and your new password',
      operationId: 'postChangePassword',
    },
  })
