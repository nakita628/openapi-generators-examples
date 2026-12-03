import { Elysia, t } from 'elysia'
import { GetpathwaysbyparentontologytermModel } from './model'

export const getpathwaysbyparentontologyterm = new Elysia().get(
  '/getPathwaysByParentOntologyTerm',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: GetpathwaysbyparentontologytermModel.getGetPathwaysByParentOntologyTermQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pathway list', 'Ontology tags', 'All functions'],
      description: 'getPathwaysByParentOntologyTerm',
      operationId: 'getGetPathwaysByParentOntologyTerm',
    },
  },
)
