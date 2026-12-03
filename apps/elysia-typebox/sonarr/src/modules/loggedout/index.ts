import { Elysia, t } from 'elysia'
import { LoggedoutModel } from './model'

export const loggedout = new Elysia().get('/loggedout', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['StaticResource'], operationId: 'getLoggedout' },
})
