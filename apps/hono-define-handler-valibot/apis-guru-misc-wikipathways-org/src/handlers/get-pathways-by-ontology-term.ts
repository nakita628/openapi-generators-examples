import { Hono } from 'hono'
import { getGetPathwaysByOntologyTermHandler } from '../routes'

export const getPathwaysByOntologyTermHandler = new Hono().get(
  '/getPathwaysByOntologyTerm',
  getGetPathwaysByOntologyTermHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
