import { Elysia, t } from 'elysia'
import { VersionModel } from './model'

export const version = new Elysia().get('/version', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['Stats'], summary: 'Version', description: 'Version', operationId: 'version' },
})
