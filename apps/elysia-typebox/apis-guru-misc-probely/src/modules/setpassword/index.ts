import { Elysia } from 'elysia'
import { EmailTokenSchema, PasswordSchema } from '../../components/schemas'
import { SetpasswordModel } from './model'

export const setpassword = new Elysia()
  .model({ EmailToken: EmailTokenSchema, Password: PasswordSchema })
  .post('/setpassword', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetpasswordModel.postSetpasswordBody,
    response: {
      200: SetpasswordModel.postSetpasswordResponse200,
      400: SetpasswordModel.postSetpasswordResponse400,
    },
    detail: {
      tags: ['Password Reset'],
      summary: 'Reset password after asking for a reset (with the token sent by email).\n',
      operationId: 'postSetpassword',
    },
  })
