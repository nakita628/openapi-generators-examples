import { Hono } from 'hono'
import {
  getInstitutionsIdHandler,
  putInstitutionsIdHandler,
  deleteInstitutionsIdHandler,
  getInstitutionsIdAccountsHandler,
} from '../routes'

export const institutionsHandler = new Hono()
  .get(
    '/institutions/:id',
    getInstitutionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/institutions/:id',
    putInstitutionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/institutions/:id',
    deleteInstitutionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/institutions/:id/accounts',
    getInstitutionsIdAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
