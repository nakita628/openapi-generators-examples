import { Elysia, t } from 'elysia'
import { LogoutAllModel } from './model'

export const logoutAll = new Elysia().post('/:realm/logout-all', ({ params }) => { throw new Error('Not implemented') }, {
  params: LogoutAllModel.postByRealmLogoutAllParams,
  response: { '2XX': t.Void() },
  detail: {
    tags: ['Realms Admin'],
    summary: 'Removes all user sessions.',
    operationId: 'postByRealmLogoutAll',
  },
})
