import { Hono } from 'hono'
import {
  getOntolIdentifierIndexHandler,
  postOntolIdentifierIndexHandler,
  getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonHandler,
  getOntolLabelerIndexHandler,
  getOntolSubgraphOntologyNodeHandler,
  postOntolSubgraphOntologyNodeHandler,
} from '../routes'

export const ontolHandler = new Hono()
  .get(
    '/ontol/identifier/',
    getOntolIdentifierIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ontol/identifier/',
    postOntolIdentifierIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontol/information_content/:subject_category/:object_category/:subject_taxon',
    getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ontol/labeler/',
    getOntolLabelerIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontol/subgraph/:ontology/:node',
    getOntolSubgraphOntologyNodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ontol/subgraph/:ontology/:node',
    postOntolSubgraphOntologyNodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
