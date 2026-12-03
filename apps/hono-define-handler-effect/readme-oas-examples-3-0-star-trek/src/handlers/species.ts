import { Hono } from 'hono'
import { getSpeciesHandler, getSpeciesSearchHandler, postSpeciesSearchHandler } from '../routes'

export const speciesHandler = new Hono()
  .get(
    '/species',
    getSpeciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/species/search',
    getSpeciesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/species/search',
    postSpeciesSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
