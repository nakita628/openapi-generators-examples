import { Hono } from 'hono'
import {
  getCompaniesHandler,
  postCompaniesHandler,
  getCompaniesCompanyIdHandler,
  putCompaniesCompanyIdHandler,
  deleteCompaniesCompanyIdHandler,
  getCompaniesCompanyIdContactsHandler,
  getCompaniesCompanyIdSegmentsHandler,
  getCompaniesCompanyIdNotesHandler,
  postCompaniesCompanyIdNotesHandler,
  postCompaniesSearchHandler,
  postCompaniesListHandler,
  getCompaniesScrollHandler,
} from '../routes'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    getCompaniesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies',
    postCompaniesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:company_id',
    getCompaniesCompanyIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/companies/:company_id',
    putCompaniesCompanyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/companies/:company_id',
    deleteCompaniesCompanyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:company_id/contacts',
    getCompaniesCompanyIdContactsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:company_id/segments',
    getCompaniesCompanyIdSegmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:company_id/notes',
    getCompaniesCompanyIdNotesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:company_id/notes',
    postCompaniesCompanyIdNotesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/search',
    postCompaniesSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/list',
    postCompaniesListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/scroll',
    getCompaniesScrollHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
