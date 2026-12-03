import { Elysia, t } from 'elysia'
import { ListorganismsModel } from './model'

export const listorganisms = new Elysia().get('/listOrganisms', ({ query }) => { throw new Error('Not implemented') }, {
  query: ListorganismsModel.getListOrganismsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Organism list', 'All functions'],
    description: 'listOrganisms',
    operationId: 'getListOrganisms',
  },
})
