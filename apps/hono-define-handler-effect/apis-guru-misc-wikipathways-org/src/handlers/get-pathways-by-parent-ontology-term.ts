import { Hono } from 'hono'
import { getGetPathwaysByParentOntologyTermHandler } from '../routes'

export const getPathwaysByParentOntologyTermHandler = new Hono().get(
  '/getPathwaysByParentOntologyTerm',
  getGetPathwaysByParentOntologyTermHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
