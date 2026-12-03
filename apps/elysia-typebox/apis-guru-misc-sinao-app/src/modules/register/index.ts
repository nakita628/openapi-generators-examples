import { Elysia, t } from 'elysia'
import { RegisterModel } from './model'

export const register = new Elysia().post('/register', ({ query }) => { throw new Error('Not implemented') }, {
  query: RegisterModel.accountCreateQuery,
  response: { 200: t.Void(), 422: t.Void() },
  detail: {
    tags: ['hidden'],
    summary: 'Create an User',
    description:
      'Create a new `User` from the registration form. The user will be created without an application or access, there is nothing he can do without another step such as creating an application or inviting access',
    operationId: 'account.create',
    security: [{}],
  },
})
