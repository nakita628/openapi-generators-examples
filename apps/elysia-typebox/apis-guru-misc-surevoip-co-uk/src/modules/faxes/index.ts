import { Elysia, t } from 'elysia'
import { FaxesModel } from './model'

export const faxes = new Elysia().get('/faxes', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['faxes'], summary: 'List global ongoing faxes', operationId: 'getFaxes' },
})
