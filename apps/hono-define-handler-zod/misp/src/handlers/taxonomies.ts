import { Hono } from 'hono'
import {
  getTaxonomiesHandler,
  getTaxonomiesViewTaxonomyIdHandler,
  postTaxonomiesEnableTaxonomyIdHandler,
  postTaxonomiesDisableTaxonomyIdHandler,
  postTaxonomiesUpdateHandler,
  getTaxonomiesTaxonomyTagsTaxonomyIdHandler,
  getTaxonomiesExportTaxonomyIdHandler,
} from '../routes'

export const taxonomiesHandler = new Hono()
  .get(
    '/taxonomies',
    getTaxonomiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxonomies/view/:taxonomyId',
    getTaxonomiesViewTaxonomyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/taxonomies/enable/:taxonomyId',
    postTaxonomiesEnableTaxonomyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/taxonomies/disable/:taxonomyId',
    postTaxonomiesDisableTaxonomyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/taxonomies/update',
    postTaxonomiesUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxonomies/taxonomy_tags/:taxonomyId',
    getTaxonomiesTaxonomyTagsTaxonomyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxonomies/export/:taxonomyId',
    getTaxonomiesExportTaxonomyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
