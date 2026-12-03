import { Elysia, t } from 'elysia'
import { ClearKeysCacheModel } from './model'

export const clearKeysCache = new Elysia().post('/:realm/clear-keys-cache', ({ params }) => { throw new Error('Not implemented') }, {
  params: ClearKeysCacheModel.postByRealmClearKeysCacheParams,
  response: { '2XX': t.Void() },
  detail: {
    tags: ['Realms Admin'],
    summary: 'Clear cache of external public keys (Public keys of clients or Identity providers)',
    operationId: 'postByRealmClearKeysCache',
  },
})
