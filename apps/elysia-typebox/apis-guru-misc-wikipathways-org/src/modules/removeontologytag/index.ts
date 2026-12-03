import { Elysia, t } from 'elysia'
import { RemoveontologytagModel } from './model'

export const removeontologytag = new Elysia().get('/removeOntologyTag', ({ query }) => { throw new Error('Not implemented') }, {
  query: RemoveontologytagModel.getRemoveOntologyTagQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'removeOntologyTag',
    operationId: 'getRemoveOntologyTag',
  },
})
