import { Hono } from 'hono'
import {
  getCompaniesHandler,
  postCompaniesHandler,
  postCompaniesImportHandler,
  patchCompaniesLinkUnlinkIdHandler,
  getCompaniesIdHandler,
  deleteCompaniesIdHandler,
  patchCompaniesIdHandler,
} from '../routes'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    getCompaniesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies',
    postCompaniesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/import',
    postCompaniesImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/link-unlink/:id',
    patchCompaniesLinkUnlinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:id',
    getCompaniesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/companies/:id',
    deleteCompaniesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:id',
    patchCompaniesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
