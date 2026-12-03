import { Hono } from 'hono'
import {
  postCustomDataIdentifiersGetHandler,
  postCustomDataIdentifiersHandler,
  getCustomDataIdentifiersIdHandler,
  deleteCustomDataIdentifiersIdHandler,
  postCustomDataIdentifiersListHandler,
  postCustomDataIdentifiersTestHandler,
} from '../routes'

export const customDataIdentifiersHandler = new Hono()
  .post(
    '/custom-data-identifiers/get',
    postCustomDataIdentifiersGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom-data-identifiers',
    postCustomDataIdentifiersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom-data-identifiers/:id',
    getCustomDataIdentifiersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/custom-data-identifiers/:id',
    deleteCustomDataIdentifiersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom-data-identifiers/list',
    postCustomDataIdentifiersListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom-data-identifiers/test',
    postCustomDataIdentifiersTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
