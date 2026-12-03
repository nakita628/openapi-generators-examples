import { Hono } from 'hono'
import {
  getCrmObjects202609CompaniesHandler,
  postCrmObjects202609CompaniesHandler,
  postCrmObjects202609CompaniesBatchArchiveHandler,
  postCrmObjects202609CompaniesBatchCreateHandler,
  postCrmObjects202609CompaniesBatchReadHandler,
  postCrmObjects202609CompaniesBatchUpdateHandler,
  postCrmObjects202609CompaniesBatchUpsertHandler,
  postCrmObjects202609CompaniesGdprDeleteHandler,
  postCrmObjects202609CompaniesMergeHandler,
  postCrmObjects202609CompaniesSearchHandler,
  getCrmObjects202609CompaniesCompanyIdHandler,
  deleteCrmObjects202609CompaniesCompanyIdHandler,
  patchCrmObjects202609CompaniesCompanyIdHandler,
  getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/companies',
    getCrmObjects202609CompaniesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies',
    postCrmObjects202609CompaniesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/batch/archive',
    postCrmObjects202609CompaniesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/batch/create',
    postCrmObjects202609CompaniesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/batch/read',
    postCrmObjects202609CompaniesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/batch/update',
    postCrmObjects202609CompaniesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/batch/upsert',
    postCrmObjects202609CompaniesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/gdpr-delete',
    postCrmObjects202609CompaniesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/merge',
    postCrmObjects202609CompaniesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/companies/search',
    postCrmObjects202609CompaniesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/companies/:companyId',
    getCrmObjects202609CompaniesCompanyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/companies/:companyId',
    deleteCrmObjects202609CompaniesCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/companies/:companyId',
    patchCrmObjects202609CompaniesCompanyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/companies/:companyId/associations/:toObjectType',
    getCrmObjects202609CompaniesCompanyIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
