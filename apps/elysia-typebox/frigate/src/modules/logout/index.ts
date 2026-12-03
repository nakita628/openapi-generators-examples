import { Elysia } from 'elysia'
import { LogoutModel } from './model'

export const logout = new Elysia().get('/logout', () => { throw new Error('Not implemented') }, {
  response: { 200: LogoutModel.logout_logout_getResponse200 },
  detail: {
    tags: ['Auth'],
    summary: 'Logout user',
    description:
      '**Access:** Public — no authentication required.\n\nLogs out the current user by clearing the session cookie. After logout, subsequent requests will require re-authentication.',
    operationId: 'logout_logout_get',
  },
})
