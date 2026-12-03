import { Elysia, t } from 'elysia'
import { SaveontologytagModel } from './model'

export const saveontologytag = new Elysia().get('/saveOntologyTag', ({ query }) => { throw new Error('Not implemented') }, {
  query: SaveontologytagModel.getSaveOntologyTagQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'saveOntologyTag',
    operationId: 'getSaveOntologyTag',
  },
})
