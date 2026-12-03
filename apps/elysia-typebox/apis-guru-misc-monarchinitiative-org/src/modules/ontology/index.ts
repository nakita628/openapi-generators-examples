import { Elysia, t } from 'elysia'
import { OntologyModel } from './model'

export const ontology = new Elysia()
  .get('/ontology/shared/:subject/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.get_ontology_terms_shared_ancestorParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontology'],
      summary: 'Returns the ancestor ontology terms shared by two ontology terms',
      operationId: 'get_ontology_terms_shared_ancestor',
    },
  })
  .get('/ontology/subset/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.get_ontology_subsetParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontology'],
      summary: 'Returns meta data of an ontology subset (slim)',
      operationId: 'get_ontology_subset',
    },
  })
  .get('/ontology/term/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.get_ontology_termParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontology'],
      summary: 'Returns meta data of an ontology term',
      operationId: 'get_ontology_term',
    },
  })
  .get('/ontology/term/:id/graph', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.get_ontology_term_graphParams,
    query: OntologyModel.get_ontology_term_graphQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontology'],
      summary: 'Returns graph of an ontology term',
      operationId: 'get_ontology_term_graph',
    },
  })
  .get('/ontology/term/:id/subgraph', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.get_ontology_term_subgraphParams,
    query: OntologyModel.get_ontology_term_subgraphQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontology'],
      summary: 'Extract a subgraph from an ontology term',
      operationId: 'get_ontology_term_subgraph',
    },
  })
  .get('/ontology/term/:id/subsets', ({ params }) => { throw new Error('Not implemented') }, {
    params: OntologyModel.get_ontology_term_subsetsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontology'],
      summary: 'Returns subsets (slims) associated to an ontology term',
      operationId: 'get_ontology_term_subsets',
    },
  })
