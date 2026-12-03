import { Hono } from 'hono'
import {
  getPreprintProvidersIndexHandler,
  getPreprintProvidersPreprintProviderIdIndexHandler,
  getPreprintProvidersPreprintProviderIdLicensesIndexHandler,
  getPreprintProvidersPreprintProviderIdPreprintsIndexHandler,
  getPreprintProvidersPreprintProviderIdTaxonomiesIndexHandler,
} from '../routes'

export const preprintProvidersHandler = new Hono()
  .get(
    '/preprint_providers/',
    getPreprintProvidersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprint_providers/:preprint_provider_id/',
    getPreprintProvidersPreprintProviderIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    getPreprintProvidersPreprintProviderIdLicensesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    getPreprintProvidersPreprintProviderIdPreprintsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    getPreprintProvidersPreprintProviderIdTaxonomiesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
