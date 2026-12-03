import { Elysia, t } from 'elysia'
import { XmltojsonModel } from './model'

export const xmltojson = new Elysia().post('/xmltojson', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'postXmltojson' },
})
