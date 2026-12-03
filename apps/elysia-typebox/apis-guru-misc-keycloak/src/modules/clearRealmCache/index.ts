import { Elysia, t } from 'elysia'
import { ClearRealmCacheModel } from './model'

export const clearRealmCache = new Elysia().post('/:realm/clear-realm-cache', ({ params }) => { throw new Error('Not implemented') }, {
  params: ClearRealmCacheModel.postByRealmClearRealmCacheParams,
  response: { '2XX': t.Void() },
  detail: {
    tags: ['Realms Admin'],
    summary: 'Clear realm cache',
    operationId: 'postByRealmClearRealmCache',
  },
})
