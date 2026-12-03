import { Elysia, t } from 'elysia'
import { CacheModel } from './model'

export const cache = new Elysia().delete('/cache/:source_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: CacheModel.purge_sourceParams,
  response: { 200: t.Void(), 404: t.Void() },
  detail: { tags: ['crate::srv'], operationId: 'purge_source' },
})
