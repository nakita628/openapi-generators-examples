import { Elysia, t } from 'elysia'
import { CleanModel } from './model'

export const clean = new Elysia().head('/clean', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 500: t.Void() },
  detail: { tags: [], description: 'clean up the uploaded files', operationId: 'clean' },
})
