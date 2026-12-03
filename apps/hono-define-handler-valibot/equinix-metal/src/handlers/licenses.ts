import { Hono } from 'hono'
import { getLicensesIdHandler, putLicensesIdHandler, deleteLicensesIdHandler } from '../routes'

export const licensesHandler = new Hono()
  .get(
    '/licenses/:id',
    getLicensesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/licenses/:id',
    putLicensesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/licenses/:id',
    deleteLicensesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
