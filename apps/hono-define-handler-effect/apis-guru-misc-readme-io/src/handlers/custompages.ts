import { Hono } from 'hono'
import {
  getCustompagesHandler,
  postCustompagesHandler,
  getCustompagesSlugHandler,
  putCustompagesSlugHandler,
  deleteCustompagesSlugHandler,
} from '../routes'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    getCustompagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custompages',
    postCustompagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custompages/:slug',
    getCustompagesSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custompages/:slug',
    putCustompagesSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/custompages/:slug',
    deleteCustompagesSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
