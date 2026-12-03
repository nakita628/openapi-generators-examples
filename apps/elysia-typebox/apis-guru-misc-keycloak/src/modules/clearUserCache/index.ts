import { Elysia, t } from 'elysia'
import { ClearUserCacheModel } from './model'

export const clearUserCache = new Elysia().post('/:realm/clear-user-cache', ({ params }) => { throw new Error('Not implemented') }, {
  params: ClearUserCacheModel.postByRealmClearUserCacheParams,
  response: { '2XX': t.Void() },
  detail: {
    tags: ['Realms Admin'],
    summary: 'Clear user cache',
    operationId: 'postByRealmClearUserCache',
  },
})
