import { Elysia, t } from 'elysia'
import { OntolModel } from './model'

export const ontol = new Elysia()
  .get('/ontol/identifier', ({ query }) => { throw new Error('Not implemented') }, {
    query: OntolModel.get_ontol_identifier_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontol/identifier'],
      summary: 'Fetches a map from CURIEs/IDs to labels',
      operationId: 'get_ontol_identifier_resource',
    },
  })
  .post('/ontol/identifier', ({ query }) => { throw new Error('Not implemented') }, {
    query: OntolModel.post_ontol_identifier_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontol/identifier'],
      summary: 'Fetches a map from CURIEs/IDs to labels',
      description:
        "Takes 'label' list argument either as a querystring argument or as a key\nin the POST body when content-type is application/json.",
      operationId: 'post_ontol_identifier_resource',
    },
  })
  .get(
    '/ontol/information_content/:subject_category/:object_category/:subject_taxon',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OntolModel.get_information_content_resourceParams,
      query: OntolModel.get_information_content_resourceQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['ontol'],
        summary: 'Returns information content (IC) for a set of relevant ontology classes',
        description:
          '```\nIC = -log2( freq(t) / popSize )\n```\n\nHere the frequency and population is calculated for a particular dataset:\ne.g. all human disease-phenotype associations',
        operationId: 'get_information_content_resource',
      },
    },
  )
  .get('/ontol/labeler', ({ query }) => { throw new Error('Not implemented') }, {
    query: OntolModel.get_ontol_labeler_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontol/labeler'],
      summary: 'Fetches a map from CURIEs/IDs to labels',
      operationId: 'get_ontol_labeler_resource',
    },
  })
  .get('/ontol/subgraph/:ontology/:node', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OntolModel.get_extract_ontology_subgraph_resourceParams,
    query: OntolModel.get_extract_ontology_subgraph_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontol'],
      summary: 'Extract a subgraph from an ontology',
      operationId: 'get_extract_ontology_subgraph_resource',
    },
  })
  .post('/ontol/subgraph/:ontology/:node', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OntolModel.post_extract_ontology_subgraph_resourceParams,
    query: OntolModel.post_extract_ontology_subgraph_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ontol'],
      summary: 'Extract a subgraph from an ontology',
      operationId: 'post_extract_ontology_subgraph_resource',
    },
  })
