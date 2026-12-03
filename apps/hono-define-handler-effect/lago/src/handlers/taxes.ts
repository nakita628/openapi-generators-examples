import { Hono } from 'hono'
import {
  getTaxesHandler,
  postTaxesHandler,
  getTaxesCodeHandler,
  putTaxesCodeHandler,
  deleteTaxesCodeHandler,
} from '../routes'

export const taxesHandler = new Hono()
  .get(
    '/taxes',
    getTaxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/taxes',
    postTaxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/taxes/:code',
    getTaxesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/taxes/:code',
    putTaxesCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/taxes/:code',
    deleteTaxesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
