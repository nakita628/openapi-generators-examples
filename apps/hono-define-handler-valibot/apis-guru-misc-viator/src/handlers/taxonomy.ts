import { Hono } from 'hono'
import {
  postTaxonomyAttractionsHandler,
  getTaxonomyCategoriesHandler,
  getTaxonomyDestinationsHandler,
} from '../routes'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    postTaxonomyAttractionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxonomy/categories',
    getTaxonomyCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxonomy/destinations',
    getTaxonomyDestinationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
