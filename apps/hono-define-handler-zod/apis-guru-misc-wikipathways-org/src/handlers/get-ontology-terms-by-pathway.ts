import { Hono } from 'hono'
import { getGetOntologyTermsByPathwayHandler } from '../routes'

export const getOntologyTermsByPathwayHandler = new Hono().get(
  '/getOntologyTermsByPathway',
  getGetOntologyTermsByPathwayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
