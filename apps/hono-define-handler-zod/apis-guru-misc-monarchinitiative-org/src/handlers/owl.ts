import { Hono } from 'hono'
import { getOwlOntologyDlqueryQueryHandler, getOwlOntologySparqlQueryHandler } from '../routes'

export const owlHandler = new Hono()
  .get(
    '/owl/ontology/dlquery/:query',
    getOwlOntologyDlqueryQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owl/ontology/sparql/:query',
    getOwlOntologySparqlQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
