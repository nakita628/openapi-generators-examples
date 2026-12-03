import { Hono } from 'hono'
import {
  getAddOnsHandler,
  postAddOnsHandler,
  getAddOnsCodeHandler,
  putAddOnsCodeHandler,
  deleteAddOnsCodeHandler,
} from '../routes'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    getAddOnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/add_ons',
    postAddOnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/add_ons/:code',
    getAddOnsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/add_ons/:code',
    putAddOnsCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/add_ons/:code',
    deleteAddOnsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
