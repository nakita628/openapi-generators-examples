import { Hono } from 'hono'
import {
  getApiPatchV1AdvisoriesHandler,
  getApiPatchV1AdvisoriesAdvisoryIdHandler,
  getApiPatchV1AdvisoriesAdvisoryIdSystemsHandler,
  getApiPatchV1ExportAdvisoriesHandler,
  getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsHandler,
  getApiPatchV1ExportPackagesHandler,
  getApiPatchV1ExportPackagesPackageNameSystemsHandler,
  getApiPatchV1ExportSystemsHandler,
  getApiPatchV1ExportSystemsInventoryIdAdvisoriesHandler,
  getApiPatchV1ExportSystemsInventoryIdPackagesHandler,
  getApiPatchV1PackagesIndexHandler,
  getApiPatchV1PackagesPackageNameHandler,
  getApiPatchV1PackagesPackageNameSystemsHandler,
  getApiPatchV1PackagesPackageNameVersionsHandler,
  getApiPatchV1SystemsHandler,
  getApiPatchV1SystemsInventoryIdHandler,
  deleteApiPatchV1SystemsInventoryIdHandler,
  getApiPatchV1SystemsInventoryIdAdvisoriesHandler,
  getApiPatchV1SystemsInventoryIdPackagesHandler,
  postApiPatchV1ViewsAdvisoriesSystemsHandler,
  postApiPatchV1ViewsSystemsAdvisoriesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    getApiPatchV1AdvisoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id',
    getApiPatchV1AdvisoriesAdvisoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    getApiPatchV1AdvisoriesAdvisoryIdSystemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/advisories',
    getApiPatchV1ExportAdvisoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/advisories/:advisory_id/systems',
    getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/packages',
    getApiPatchV1ExportPackagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/packages/:package_name/systems',
    getApiPatchV1ExportPackagesPackageNameSystemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/systems',
    getApiPatchV1ExportSystemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/advisories',
    getApiPatchV1ExportSystemsInventoryIdAdvisoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/packages',
    getApiPatchV1ExportSystemsInventoryIdPackagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/packages/',
    getApiPatchV1PackagesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/packages/:package_name',
    getApiPatchV1PackagesPackageNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    getApiPatchV1PackagesPackageNameSystemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/packages/:package_name/versions',
    getApiPatchV1PackagesPackageNameVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/systems',
    getApiPatchV1SystemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/systems/:inventory_id',
    getApiPatchV1SystemsInventoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    deleteApiPatchV1SystemsInventoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    getApiPatchV1SystemsInventoryIdAdvisoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/packages',
    getApiPatchV1SystemsInventoryIdPackagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patch/v1/views/advisories/systems',
    postApiPatchV1ViewsAdvisoriesSystemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    postApiPatchV1ViewsSystemsAdvisoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
