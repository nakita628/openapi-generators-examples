import { Elysia, t } from 'elysia'
import { OntologyModel } from './model'

export const ontology = new Elysia()
  .get('/ontology/ont/:accId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.getOntDagsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ontology'],
      summary: 'Returns child and parent terms for Accession ID',
      operationId: 'getOntDagsUsingGET',
    },
  })
  .get('/ontology/term/:accId1/:accId2', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.isDescendantOfUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ontology'],
      summary: 'Returns true or false for terms',
      operationId: 'isDescendantOfUsingGET',
    },
  })
  .get('/ontology/term/:accId1', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.getTermUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ontology'],
      summary: 'Returns term for Accession ID',
      operationId: 'getTermUsingGET',
    },
  })
