import { Elysia, t } from 'elysia'
import { JsontoxmlModel } from './model'

export const jsontoxml = new Elysia().post('/jsontoxml', ({ body }) => { throw new Error('Not implemented') }, {
  body: JsontoxmlModel.postJsontoxmlBody,
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'postJsontoxml' },
})
