import { Hono } from 'hono'
import { getTaxonomiesIndexHandler, getTaxonomiesTaxonomyIdIndexHandler } from '../routes'

export const taxonomiesHandler = new Hono()
  .get(
    '/taxonomies/',
    getTaxonomiesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxonomies/:taxonomy_id/',
    getTaxonomiesTaxonomyIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
