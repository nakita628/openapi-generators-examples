import { Elysia, t } from 'elysia'
import { LoginModel } from './model'

export const login = new Elysia().get('/login', ({ query }) => { throw new Error('Not implemented') }, {
  query: LoginModel.getLoginQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['User management', 'All functions'],
    description:
      'loginStart a logged in session, using an existing WikiPathways account. This function will return an authentication code that can be used to excecute methods that need authentication (e.g. updatePathway).',
    operationId: 'getLogin',
  },
})
