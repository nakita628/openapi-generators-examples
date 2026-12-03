import { Elysia, t } from 'elysia'
import { AboutModel } from './model'

export const about = new Elysia()
  .get('/about/release_notes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['about'], operationId: 'get_release_notes' },
  })
  .get('/about/version', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['about'], operationId: 'get_version' },
  })
