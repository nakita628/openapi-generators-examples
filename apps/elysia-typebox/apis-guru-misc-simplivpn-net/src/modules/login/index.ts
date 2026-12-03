import { Elysia, t } from 'elysia'
import { UserLoginSchema } from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({ UserLogin: UserLoginSchema })
  .post('/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserLogin',
    response: { 200: t.Void() },
    detail: {
      tags: ['SimpliVPNAPI'],
      summary: 'Login',
      description:
        'This route allows you to login a user. The response will give you a Bearer auth token to use with all rquests pertaining to the user. This token expires in 7 days, so for every request you should check if you get an unauthorized responsve and re-validate the login if needed.',
      operationId: 'Login',
    },
  })
