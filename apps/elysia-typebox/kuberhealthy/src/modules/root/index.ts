import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'HTML status page', operationId: 'get' },
})
