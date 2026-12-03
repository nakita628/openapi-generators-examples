import { Hono } from 'hono'
import {
  getOntologySharedSubjectObjectHandler,
  getOntologySubsetIdHandler,
  getOntologyTermIdHandler,
  getOntologyTermIdGraphHandler,
  getOntologyTermIdSubgraphHandler,
  getOntologyTermIdSubsetsHandler,
} from '../routes'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    getOntologySharedSubjectObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/subset/:id',
    getOntologySubsetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/term/:id',
    getOntologyTermIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/term/:id/graph',
    getOntologyTermIdGraphHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/term/:id/subgraph',
    getOntologyTermIdSubgraphHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/term/:id/subsets',
    getOntologyTermIdSubsetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
