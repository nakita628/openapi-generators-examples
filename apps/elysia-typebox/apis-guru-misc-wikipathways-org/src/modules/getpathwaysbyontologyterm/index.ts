import { Elysia, t } from 'elysia'
import { GetpathwaysbyontologytermModel } from './model'

export const getpathwaysbyontologyterm = new Elysia().get(
  '/getPathwaysByOntologyTerm',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: GetpathwaysbyontologytermModel.getGetPathwaysByOntologyTermQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pathway list', 'Ontology tags', 'All functions'],
      description: 'getPathwaysByOntologyTerm',
      operationId: 'getGetPathwaysByOntologyTerm',
    },
  },
)
