import { Hono } from 'hono'
import { getNameConceptTypeSpecificConceptJsonHandler } from '../routes'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  getNameConceptTypeSpecificConceptJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
